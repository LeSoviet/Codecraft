import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Clock, Target, CheckCircle, BookOpen, Code, Lightbulb, Trophy, Play, RotateCcw, Copy, Download } from "lucide-react";
import { ExtendedCourse, CourseModule } from "@/data/extendedCourses";

interface ExtendedCourseViewerProps {
  course: ExtendedCourse;
  onBack: () => void;
}

const ExtendedCourseViewer = ({ course, onBack }: ExtendedCourseViewerProps) => {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [showCodeViewer, setShowCodeViewer] = useState(true);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState("macro");
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Práctica HTML</title>
    <style>
        /* Tu CSS aquí */
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <h1>¡Hola Mundo!</h1>
    <p>Comienza a practicar HTML aquí...</p>
</body>
</html>`);
  const [previewKey, setPreviewKey] = useState(0);

  const currentModule = course.modules[currentModuleIndex];
  const progress = ((currentModuleIndex + 1) / course.modules.length) * 100;

  const handleNextModule = () => {
    if (currentModuleIndex < course.modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1);
    }
  };

  const handlePrevModule = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
    }
  };

  const toggleModuleCompletion = (moduleId: string) => {
    const newCompleted = new Set(completedModules);
    if (newCompleted.has(moduleId)) {
      newCompleted.delete(moduleId);
    } else {
      newCompleted.add(moduleId);
    }
    setCompletedModules(newCompleted);
  };

  const isModuleCompleted = (moduleId: string) => completedModules.has(moduleId);

  const runCode = () => {
    setPreviewKey(prev => prev + 1);
  };

  const resetCode = () => {
    setHtmlCode(`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Práctica HTML</title>
    <style>
        /* Tu CSS aquí */
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <h1>¡Hola Mundo!</h1>
    <p>Comienza a practicar HTML aquí...</p>
</body>
</html>`);
    setPreviewKey(prev => prev + 1);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(htmlCode);
  };

  const loadExample = (exampleCode: string) => {
    setHtmlCode(exampleCode);
    setPreviewKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Volver a Cursos
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{course.title}</h1>
                <p className="text-muted-foreground">{course.phase}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary">{course.level}</Badge>
              <Badge variant="outline">{course.duration}</Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCodeViewer(!showCodeViewer)}
              >
                {showCodeViewer ? (
                  <><EyeOff className="h-4 w-4 mr-2" />Ocultar Código</>
                ) : (
                  <><Eye className="h-4 w-4 mr-2" />Mostrar Código</>
                )}
              </Button>
            </div>
          </div>
          
          {/* Progress */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progreso del Curso</span>
              <span className="text-sm text-muted-foreground">
                Módulo {currentModuleIndex + 1} de {course.modules.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      <div className="w-full px-6 py-6">
        <div className={`grid gap-6 ${showCodeViewer ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}>
          {/* Content Panel */}
          <div className="space-y-6">
            {/* Module Navigation */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <span className="text-2xl">{course.icon}</span>
                      <span>{currentModule.title}</span>
                      {isModuleCompleted(currentModule.id) && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                    </CardTitle>
                    <CardDescription className="flex items-center space-x-4 mt-2">
                      <span className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{currentModule.duration}</span>
                      </span>
                    </CardDescription>
                  </div>
                  <Button
                    variant={isModuleCompleted(currentModule.id) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleModuleCompletion(currentModule.id)}
                  >
                    {isModuleCompleted(currentModule.id) ? "Completado" : "Marcar como Completado"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{currentModule.description}</p>
                
                {/* Navigation Buttons */}
                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={handlePrevModule}
                    disabled={currentModuleIndex === 0}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Anterior
                  </Button>
                  <Button
                    onClick={handleNextModule}
                    disabled={currentModuleIndex === course.modules.length - 1}
                  >
                    Siguiente
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Learning Phases */}
            <Card>
              <CardHeader>
                <CardTitle>Contenido del Módulo</CardTitle>
                <CardDescription>
                  Sigue las 4 fases de aprendizaje para dominar este módulo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="macro" className="flex items-center space-x-1">
                      <BookOpen className="h-4 w-4" />
                      <span className="hidden sm:inline">Macro</span>
                    </TabsTrigger>
                    <TabsTrigger value="theory" className="flex items-center space-x-1">
                      <Target className="h-4 w-4" />
                      <span className="hidden sm:inline">Teoría</span>
                    </TabsTrigger>
                    <TabsTrigger value="practice" className="flex items-center space-x-1">
                      <Code className="h-4 w-4" />
                      <span className="hidden sm:inline">Práctica</span>
                    </TabsTrigger>
                    <TabsTrigger value="conclusion" className="flex items-center space-x-1">
                      <Trophy className="h-4 w-4" />
                      <span className="hidden sm:inline">Conclusión</span>
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="macro" className="mt-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <BookOpen className="h-5 w-5 text-blue-500" />
                        <h3 className="text-lg font-semibold">Visión General</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {currentModule.macro}
                      </p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="theory" className="mt-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Target className="h-5 w-5 text-green-500" />
                        <h3 className="text-lg font-semibold">Conceptos Teóricos</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                        {currentModule.theory.explanation}
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-medium">Conceptos Clave:</h4>
                        <ul className="space-y-2">
                          {currentModule.theory.concepts.map((concept, index) => (
                            <li key={index} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                              <span className="text-sm leading-relaxed">{concept}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="practice" className="mt-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Code className="h-5 w-5 text-purple-500" />
                        <h3 className="text-lg font-semibold">Práctica Guiada</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                        {currentModule.guidedPractice.introduction}
                      </p>
                      <div className="space-y-6">
                        {currentModule.guidedPractice.codeExamples.map((example, index) => (
                          <div key={index} className="border rounded-lg p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium text-purple-700 dark:text-purple-300">{example.title}</h4>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => loadExample(example.code)}
                                className="text-xs"
                              >
                                <Play className="h-3 w-3 mr-1" />
                                Probar en Editor
                              </Button>
                            </div>
                            <div className="bg-slate-900 rounded-lg p-4 mb-3 relative group">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => navigator.clipboard.writeText(example.code)}
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                              <pre className="text-green-400 text-sm font-mono overflow-x-auto">
                                <code>{example.code}</code>
                              </pre>
                            </div>
                            <p className="text-sm text-muted-foreground bg-white/50 dark:bg-black/20 p-3 rounded-lg border-l-4 border-purple-400">
                              💡 {example.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="conclusion" className="mt-6">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-2 mb-4">
                        <Trophy className="h-5 w-5 text-yellow-500" />
                        <h3 className="text-lg font-semibold">Conclusión y Síntesis</h3>
                      </div>
                      <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                        {currentModule.conclusion.summary}
                      </p>
                      
                      {/* Paso a Paso Completo */}
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-lg p-6 border-2 border-dashed border-blue-200 dark:border-blue-800">
                        <h4 className="font-bold text-xl mb-4 flex items-center">
                          <BookOpen className="h-6 w-6 mr-2 text-blue-600" />
                          Recorrido Completo: De la Teoría a la Práctica
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                            <div className="flex items-center mb-2">
                              <Target className="h-5 w-5 text-purple-600 mr-2" />
                              <span className="font-semibold text-sm">1. MACRO</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Visión general y objetivos del módulo</p>
                          </div>
                          
                          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                            <div className="flex items-center mb-2">
                              <BookOpen className="h-5 w-5 text-blue-600 mr-2" />
                              <span className="font-semibold text-sm">2. TEORÍA</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Conceptos fundamentales y explicaciones</p>
                          </div>
                          
                          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                            <div className="flex items-center mb-2">
                              <Code className="h-5 w-5 text-green-600 mr-2" />
                              <span className="font-semibold text-sm">3. PRÁCTICA</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Ejercicios guiados paso a paso</p>
                          </div>
                          
                          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                            <div className="flex items-center mb-2">
                              <Trophy className="h-5 w-5 text-yellow-600 mr-2" />
                              <span className="font-semibold text-sm">4. CONCLUSIÓN</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Integración y código final</p>
                          </div>
                        </div>
                        
                        <div className="bg-white dark:bg-slate-900 rounded-lg p-4 border">
                          <h5 className="font-semibold mb-3 text-green-700 dark:text-green-400">🎯 Cómo llegamos al código final:</h5>
                          <div className="space-y-3 text-sm">
                            <div className="flex items-start space-x-3">
                              <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded text-xs font-medium">MACRO</span>
                              <p className="text-muted-foreground">Establecimos el objetivo: crear una estructura HTML semántica y bien organizada</p>
                            </div>
                            <div className="flex items-start space-x-3">
                              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium">TEORÍA</span>
                              <p className="text-muted-foreground">Aprendimos sobre elementos semánticos, estructura del documento y mejores prácticas</p>
                            </div>
                            <div className="flex items-start space-x-3">
                              <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded text-xs font-medium">PRÁCTICA</span>
                              <p className="text-muted-foreground">Implementamos cada elemento paso a paso: header, nav, main, sections, aside y footer</p>
                            </div>
                            <div className="flex items-start space-x-3">
                              <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded text-xs font-medium">RESULTADO</span>
                              <p className="text-muted-foreground">Integramos todo en un documento HTML completo, semántico y accesible</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-lg flex items-center">
                            <Code className="h-5 w-5 mr-2 text-green-600" />
                            Código Final Completo
                          </h4>
                          <Button size="sm" variant="outline" onClick={() => loadExample(currentModule.conclusion.finalCode)}>
                            <Play className="h-4 w-4 mr-1" />
                            Probar en Editor
                          </Button>
                        </div>
                        <pre className="bg-slate-900 text-green-400 p-4 rounded text-sm overflow-x-auto max-h-96">
                          <code>{currentModule.conclusion.finalCode}</code>
                        </pre>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/30 dark:to-blue-950/30 rounded-lg p-6 border-2 border-dashed border-green-200 dark:border-green-800">
                        <h4 className="font-bold text-lg mb-4 flex items-center">
                          <CheckCircle className="h-6 w-6 mr-2 text-green-600" />
                          Puntos Clave Dominados
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {currentModule.conclusion.keyTakeaways.map((takeaway, index) => (
                            <div key={index} className="flex items-start space-x-3 bg-white dark:bg-slate-800 p-3 rounded-lg border">
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm font-medium">{takeaway}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/30 dark:to-orange-950/30 rounded-lg p-6 border-2 border-dashed border-yellow-200 dark:border-yellow-800">
                        <h4 className="font-bold text-lg mb-3 flex items-center">
                          <Lightbulb className="h-6 w-6 mr-2 text-yellow-600" />
                          ¿Qué sigue ahora?
                        </h4>
                        <p className="text-muted-foreground mb-4">Has completado la base fundamental. En el siguiente módulo aplicaremos estilos CSS a esta estructura semántica.</p>
                        <div className="flex space-x-3">
                          <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                            📚 Siguiente Módulo: CSS
                          </Button>
                          <Button size="sm" variant="outline">
                            🔄 Repasar Conceptos
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Final Project (only show on last module) */}
            {currentModuleIndex === course.modules.length - 1 && (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>🎯</span>
                    <span>Proyecto Final</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">{course.finalProject}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Interactive Code Editor Panel */}
          {showCodeViewer && (
            <div className="space-y-6">
              {/* Code Editor */}
              <Card className="border-2 border-dashed border-blue-200 dark:border-blue-800">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <Code className="h-5 w-5 text-blue-600" />
                        <span>Editor de Código Interactivo</span>
                      </CardTitle>
                      <CardDescription>
                        Escribe tu código HTML y CSS aquí. ¡Los cambios se reflejan en tiempo real!
                      </CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={runCode} className="bg-green-600 hover:bg-green-700">
                        <Play className="h-4 w-4 mr-1" />
                        Ejecutar
                      </Button>
                      <Button size="sm" variant="outline" onClick={resetCode}>
                        <RotateCcw className="h-4 w-4 mr-1" />
                        Reset
                      </Button>
                      <Button size="sm" variant="outline" onClick={copyCode}>
                        <Copy className="h-4 w-4 mr-1" />
                        Copiar
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="bg-slate-900 rounded-b-lg">
                    <div className="flex items-center space-x-2 px-4 py-2 bg-slate-800 rounded-t-lg">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="text-slate-400 text-sm ml-4">index.html</span>
                    </div>
                    <Textarea
                      value={htmlCode}
                      onChange={(e) => setHtmlCode(e.target.value)}
                      className="min-h-[400px] bg-slate-900 text-green-400 font-mono text-sm border-0 resize-none focus:ring-0 rounded-none"
                      placeholder="Escribe tu código HTML aquí..."
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Live Preview */}
              <Card className="border-2 border-dashed border-green-200 dark:border-green-800">
                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/50 dark:to-blue-950/50">
                  <CardTitle className="flex items-center space-x-2">
                    <Eye className="h-5 w-5 text-green-600" />
                    <span>Vista Previa en Vivo</span>
                  </CardTitle>
                  <CardDescription>
                    Aquí puedes ver el resultado de tu código en tiempo real
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="bg-white dark:bg-slate-900 min-h-[300px] border rounded-b-lg">
                    <iframe
                      key={previewKey}
                      srcDoc={htmlCode}
                      className="w-full h-[400px] border-0 rounded-b-lg"
                      title="Vista previa del código"
                      sandbox="allow-scripts"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions & Resources */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    <span>Acciones Rápidas</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" size="sm" className="justify-start h-auto p-3">
                      <div className="text-left">
                        <div className="font-medium">📚 Documentación</div>
                        <div className="text-xs text-muted-foreground">MDN Web Docs</div>
                      </div>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start h-auto p-3">
                      <div className="text-left">
                        <div className="font-medium">🎨 Paleta de Colores</div>
                        <div className="text-xs text-muted-foreground">Herramientas CSS</div>
                      </div>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start h-auto p-3">
                      <div className="text-left">
                        <div className="font-medium">💡 Ejemplos</div>
                        <div className="text-xs text-muted-foreground">Código de muestra</div>
                      </div>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start h-auto p-3">
                      <div className="text-left">
                        <div className="font-medium">🤝 Ayuda</div>
                        <div className="text-xs text-muted-foreground">Comunidad</div>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExtendedCourseViewer;