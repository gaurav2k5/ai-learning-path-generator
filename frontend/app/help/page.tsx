'use client'

import { motion } from 'framer-motion'
import { 
  HelpCircle, 
  MessageCircle, 
  FileText, 
  Video,
  ChevronRight,
  ExternalLink
} from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { GlowCard } from '@/components/glow-card'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'How does the AI generate my learning path?',
    answer: 'Our AI analyzes your career goals, current skills, experience level, and available study time to create a personalized learning roadmap. It considers industry standards, job market demands, and optimal learning progressions to design the most effective path for you.',
  },
  {
    question: 'Can I modify my learning path after it\'s generated?',
    answer: 'Yes! Your learning path is fully customizable. You can adjust timelines, add or remove technologies, and modify weekly goals to better fit your schedule and preferences.',
  },
  {
    question: 'How long does it typically take to complete a learning path?',
    answer: 'The duration varies based on your experience level and daily study commitment. Typically, paths range from 12-24 weeks. The AI adjusts the timeline based on the hours you can dedicate daily.',
  },
  {
    question: 'Are the project suggestions beginner-friendly?',
    answer: 'Projects are categorized by difficulty (easy, medium, hard) and are designed to progressively build your skills. Each project clearly lists the technologies required and estimated completion time.',
  },
  {
    question: 'Can I track my progress across different devices?',
    answer: 'Currently, your progress is stored locally in your browser. We\'re working on cloud sync functionality that will allow you to access your learning path from any device.',
  },
]

const helpResources = [
  {
    icon: FileText,
    title: 'Documentation',
    description: 'Detailed guides and tutorials',
    href: '#',
  },
  {
    icon: Video,
    title: 'Video Tutorials',
    description: 'Step-by-step video walkthroughs',
    href: '#',
  },
  {
    icon: MessageCircle,
    title: 'Community Forum',
    description: 'Connect with other learners',
    href: '#',
  },
]

export default function HelpPage() {
  return (
    <DashboardLayout title="Help & Support">
      <div className="p-6 max-w-4xl space-y-6">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <GlowCard>
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">How can we help?</h1>
              <p className="text-muted-foreground max-w-md mx-auto">
                Find answers to common questions or reach out to our support team.
              </p>
            </div>
          </GlowCard>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {helpResources.map((resource, index) => (
            <motion.a
              key={resource.title}
              href={resource.href}
              className="group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
            >
              <GlowCard className="h-full hover:border-primary/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <resource.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                      {resource.title}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                  </div>
                </div>
              </GlowCard>
            </motion.a>
          ))}
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <GlowCard>
            <h2 className="text-lg font-semibold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-border">
                  <AccordionTrigger className="text-left hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlowCard>
        </motion.div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <GlowCard className="text-center">
            <h2 className="text-lg font-semibold text-foreground mb-2">
              Still need help?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our support team is here to assist you with any questions.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          </GlowCard>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}
