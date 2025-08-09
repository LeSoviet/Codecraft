import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, Code, BookOpen, Lightbulb, CheckCircle } from 'lucide-react';
import { ProjectGuide as ProjectGuideType } from '@/data/projectGuides';

interface ProjectGuideProps {
  project: ProjectGuideType;
  onBack: () => void;
}

const ProjectGuide: React.FC<ProjectGuideProps> = ({ project, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const handleNextStep = () => {
    if (currentStep < project.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCompleteStep = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    if (currentStep < project.steps.length - 1) {
      handleNextStep();
    }
  };

  const progress = (completedSteps.size / project.steps.length) * 100;
  const currentStepData = project.steps[currentStep];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Volver a Proyectos
        </Button>
        <div className="text-right">
          <h1 className="text-2xl font-bold">{project.title}</h1>
          <p className="text-muted-foreground">{project.description}</p>
        </div>
      </div>

      {/* Project Info */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Información del Proyecto
              </CardTitle>
              <CardDescription>
                Duración: {project.duration} • Dificultad: {project.difficulty}
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Objetivos de Aprendizaje:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {project.learningObjectives.map((objective, index) => (
                  <li key={index}>{objective}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Prerrequisitos:</h4>
              <div className="flex flex-wrap gap-2">
                {project.prerequisites.map((prereq, index) => (
                  <Badge key={index} variant="outline">
                    {prereq}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progreso del Proyecto</span>
              <span>{completedSteps.size} de {project.steps.length} pasos completados</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Current Step */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    Paso {currentStep + 1}: {currentStepData.title}
                    {completedSteps.has(currentStep) && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                  </CardTitle>
                  <CardDescription>{currentStepData.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Code Block */}
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-gray-100">
                  <code>{currentStepData.code}</code>
                </pre>
              </div>

              {/* Explanation */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Explicación:</h4>
                <p className="text-blue-800 text-sm">{currentStepData.explanation}</p>
              </div>

              {/* Tips */}
              {currentStepData.tips && currentStepData.tips.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4" />
                    Tips:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800">
                    {currentStepData.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Paso Anterior
                </Button>
                
                <div className="flex gap-2">
                  {!completedSteps.has(currentStep) && (
                    <Button onClick={handleCompleteStep} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" />
                      Marcar como Completado
                    </Button>
                  )}
                  
                  <Button
                    onClick={handleNextStep}
                    disabled={currentStep === project.steps.length - 1}
                    className="flex items-center gap-2"
                  >
                    Siguiente Paso
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Steps Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pasos del Proyecto</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {project.steps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      index === currentStep
                        ? 'border-blue-500 bg-blue-50'
                        : completedSteps.has(index)
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => setCurrentStep(index)}
                  >
                    <div className="flex items-center gap-2">
                      {completedSteps.has(index) ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          index === currentStep ? 'border-blue-500' : 'border-gray-300'
                        }`} />
                      )}
                      <div>
                        <p className="font-medium text-sm">Paso {index + 1}</p>
                        <p className="text-xs text-muted-foreground">{step.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectGuide;