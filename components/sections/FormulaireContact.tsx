'use client'

import { useState } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

type Statut = 'idle' | 'loading' | 'success' | 'error'

export default function FormulaireContact() {
  const [statut, setStatut] = useState<Statut>('idle')
  const [erreur, setErreur] = useState('')
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatut('loading')
    setErreur('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setErreur(data.error || "Une erreur s'est produite.")
        setStatut('error')
      } else {
        setStatut('success')
        setForm({ nom: '', email: '', sujet: '', message: '' })
      }
    } catch {
      setErreur('Impossible de contacter le serveur. Vérifiez votre connexion.')
      setStatut('error')
    }
  }

  if (statut === 'success') {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <CheckCircle className="h-12 w-12 text-primary" />
        <h3 className="font-heading text-xl font-semibold">Message envoyé !</h3>
        <p className="text-muted-foreground max-w-sm">
          Nous avons bien reçu votre message et nous vous répondrons dans les meilleurs délais.
        </p>
        <Button variant="outline" onClick={() => setStatut('idle')}>
          Envoyer un autre message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="nom">Nom complet</Label>
          <Input
            id="nom"
            name="nom"
            placeholder="Votre nom"
            value={form.nom}
            onChange={handleChange}
            required
            disabled={statut === 'loading'}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="votre@email.com"
            value={form.email}
            onChange={handleChange}
            required
            disabled={statut === 'loading'}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="sujet">Sujet</Label>
        <Input
          id="sujet"
          name="sujet"
          placeholder="Objet de votre message"
          value={form.sujet}
          onChange={handleChange}
          required
          disabled={statut === 'loading'}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Votre message..."
          rows={6}
          value={form.message}
          onChange={handleChange}
          required
          disabled={statut === 'loading'}
          className="resize-none"
        />
      </div>

      {statut === 'error' && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {erreur}
        </div>
      )}

      <Button
        type="submit"
        disabled={statut === 'loading'}
        className="self-start"
        size="lg"
      >
        {statut === 'loading' ? (
          'Envoi en cours...'
        ) : (
          <>
            Envoyer le message
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  )
}
