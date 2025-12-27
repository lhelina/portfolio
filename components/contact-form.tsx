"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Send } from "lucide-react"

export function ContactForm() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: "Message sent!",
      description: "Thank you for reaching out, Hilina will get back to you soon.",
    })

    setLoading(false)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md mx-auto">
      <div className="flex gap-4">
        <Input placeholder="Name" required className="bg-secondary/50" />
        <Input type="email" placeholder="Email" required className="bg-secondary/50" />
      </div>
      <Input placeholder="Subject" required className="bg-secondary/50" />
      <Textarea placeholder="How can I help you?" required className="min-h-[150px] bg-secondary/50" />
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? (
          "Sending..."
        ) : (
          <>
            Send Message <Send className="ml-2 w-4 h-4" />
          </>
        )}
      </Button>
    </form>
  )
}
