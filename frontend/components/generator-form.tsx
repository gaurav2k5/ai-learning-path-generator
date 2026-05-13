'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Target, 
  Code2, 
  GraduationCap, 
  Clock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Loader2,
  X,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'
import { UserInput, ExperienceLevel } from '@/lib/types'
import { generateLearningPath } from '@/lib/mock-data'
import { GlowCard } from './glow-card'

const steps = [
  { id: 1, title: 'Career Goal', icon: Target, description: 'What do you want to become?' },
  { id: 2, title: 'Current Skills', icon: Code2, description: 'What do you already know?' },
  { id: 3, title: 'Experience', icon: GraduationCap, description: 'How experienced are you?' },
  { id: 4, title: 'Study Time', icon: Clock, description: 'How much time can you dedicate?' },
]

const experienceLevels: { value: ExperienceLevel; label: string; description: string }[] = [
  { value: 'beginner', label: 'Beginner', description: 'New to programming or this field' },
  { value: 'intermediate', label: 'Intermediate', description: 'Some experience with basics' },
  { value: 'advanced', label: 'Advanced', description: 'Solid foundation, looking to specialize' },
]

const suggestedSkills = [
  'JavaScript', 'Python', 'React', 'Node.js', 'HTML/CSS', 
  'TypeScript', 'SQL', 'Git', 'AWS', 'Docker'
]

const suggestedGoals = [
  'Full-Stack Developer',
  'Frontend Developer', 
  'Backend Developer',
  'Data Scientist',
  'DevOps Engineer',
  'Machine Learning Engineer',
]

export function GeneratorForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  
  const [formData, setFormData] = useState<UserInput>({
    careerGoal: '',
    currentSkills: [],
    experienceLevel: 'beginner',
    dailyStudyTime: 2,
  })

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    } else {
      handleGenerate()
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const learningPath = generateLearningPath(formData)
    
    // Store in localStorage for the results page
    localStorage.setItem('learningPath', JSON.stringify(learningPath))
    localStorage.setItem('userInput', JSON.stringify(formData))
    
    router.push('/results')
  }

  const addSkill = (skill: string) => {
    if (skill && !formData.currentSkills.includes(skill)) {
      setFormData({
        ...formData,
        currentSkills: [...formData.currentSkills, skill],
      })
    }
    setNewSkill('')
  }

  const removeSkill = (skill: string) => {
    setFormData({
      ...formData,
      currentSkills: formData.currentSkills.filter(s => s !== skill),
    })
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.careerGoal.trim().length > 0
      case 2:
        return true // Skills are optional
      case 3:
        return true // Has default value
      case 4:
        return formData.dailyStudyTime > 0
      default:
        return false
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-12">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  currentStep >= step.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                )}
                initial={false}
                animate={{
                  scale: currentStep === step.id ? 1.1 : 1,
                }}
              >
                <step.icon className="w-5 h-5" />
              </motion.div>
              <span className={cn(
                "text-xs mt-2 hidden sm:block",
                currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
              )}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={cn(
                "w-12 sm:w-24 h-0.5 mx-2",
                currentStep > step.id ? "bg-primary" : "bg-border"
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <GlowCard className="p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {steps[currentStep - 1].title}
              </h2>
              <p className="text-muted-foreground">
                {steps[currentStep - 1].description}
              </p>
            </div>

            {/* Step 1: Career Goal */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="careerGoal">What career do you want to pursue?</Label>
                  <Input
                    id="careerGoal"
                    placeholder="e.g., Full-Stack Developer, Data Scientist..."
                    value={formData.careerGoal}
                    onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                    className="mt-2 bg-secondary border-border"
                  />
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Popular choices:</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {suggestedGoals.map((goal) => (
                      <Button
                        key={goal}
                        variant="outline"
                        size="sm"
                        className={cn(
                          "border-border hover:border-primary/50 hover:bg-primary/5",
                          formData.careerGoal === goal && "border-primary bg-primary/10"
                        )}
                        onClick={() => setFormData({ ...formData, careerGoal: goal })}
                      >
                        {goal}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Current Skills */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <Label>Add your current skills</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      placeholder="Type a skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill(newSkill)}
                      className="bg-secondary border-border"
                    />
                    <Button 
                      onClick={() => addSkill(newSkill)}
                      disabled={!newSkill.trim()}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {formData.currentSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.currentSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="hover:text-primary-foreground"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <div>
                  <Label className="text-sm text-muted-foreground">Quick add:</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {suggestedSkills.filter(s => !formData.currentSkills.includes(s)).map((skill) => (
                      <Button
                        key={skill}
                        variant="outline"
                        size="sm"
                        className="border-border hover:border-primary/50 hover:bg-primary/5"
                        onClick={() => addSkill(skill)}
                      >
                        + {skill}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Experience Level */}
            {currentStep === 3 && (
              <div className="space-y-4">
                {experienceLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setFormData({ ...formData, experienceLevel: level.value })}
                    className={cn(
                      "w-full p-4 rounded-lg border text-left transition-all duration-200",
                      formData.experienceLevel === level.value
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className="font-semibold text-foreground">{level.label}</div>
                    <div className="text-sm text-muted-foreground">{level.description}</div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 4: Study Time */}
            {currentStep === 4 && (
              <div className="space-y-8">
                <div>
                  <Label>Hours per day you can dedicate to learning</Label>
                  <div className="mt-6 px-2">
                    <Slider
                      value={[formData.dailyStudyTime]}
                      onValueChange={([value]) => setFormData({ ...formData, dailyStudyTime: value })}
                      min={0.5}
                      max={8}
                      step={0.5}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                    <span>30 min</span>
                    <span className="text-2xl font-bold text-primary">
                      {formData.dailyStudyTime} {formData.dailyStudyTime === 1 ? 'hour' : 'hours'}/day
                    </span>
                    <span>8 hours</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <div className="text-sm text-muted-foreground mb-2">Estimated weekly commitment:</div>
                  <div className="text-xl font-bold text-foreground">
                    {(formData.dailyStudyTime * 7).toFixed(0)} hours/week
                  </div>
                </div>
              </div>
            )}
          </GlowCard>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
          className="border-border"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Button
          onClick={handleNext}
          disabled={!isStepValid() || isGenerating}
          className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : currentStep === 4 ? (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Path
            </>
          ) : (
            <>
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
