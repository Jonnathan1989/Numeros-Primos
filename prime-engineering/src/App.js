import React, { useState } from 'react';
import { Zap, Wrench, Award, BookOpen, Target } from 'lucide-react';
import './App.css'; // Opcional, para estilos personalizados

const PrimeEngineeringGame = () => {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [showTutorial, setShowTutorial] = useState(true);
  const [gameMode, setGameMode] = useState('menu');
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [achievements, setAchievements] = useState([]);

  const engineeringChallenges = [
    {
      id: 1,
      type: 'prime',
      title: 'Identificar Número Primo para Criptografía',
      description: 'En el algoritmo RSA usado en seguridad informática, se necesitan números primos grandes. ¿Cuál de estos es primo?',
      options: [4, 7, 9, 12],
      correct: 7,
      explanation: '7 es primo porque solo se divide por 1 y 7. En ingeniería, los primos se usan en criptografía para generar claves seguras que protegen datos en internet.',
      difficulty: 1
    },
    {
      id: 2,
      type: 'integer',
      title: 'Conteo de Componentes en Circuitos',
      description: 'En ingeniería eléctrica, un circuito tiene 4 transistores por módulo. Si hay 6 módulos, ¿cuántos transistores en total?',
      options: [20, 24, 28, 32],
      correct: 24,
      explanation: '4 × 6 = 24 transistores. Los números enteros se usan en ingeniería para contar componentes discretos en circuitos y diseños.',
      difficulty: 1
    },
    {
      id: 3,
      type: 'prime',
      title: 'Primo para Algoritmos de Hashing',
      description: 'Los números primos se usan en tablas hash para reducir colisiones. ¿Cuál de estos es primo?',
      options: [10, 11, 12, 14],
      correct: 11,
      explanation: '11 es primo. En ingeniería de software, los primos ayudan en hashing para algoritmos eficientes en bases de datos y computación.',
      difficulty: 1
    },
    {
      id: 4,
      type: 'integer',
      title: 'División en Estructuras',
      description: 'En ingeniería civil, un puente de 24 metros se divide en secciones de 6 metros. ¿Cuántas secciones hay?',
      options: [3, 4, 5, 6],
      correct: 4,
      explanation: '24 ÷ 6 = 4 secciones. Los enteros aseguran divisiones exactas en estructuras y materiales sin fracciones.',
      difficulty: 1
    },
    {
      id: 5,
      type: 'prime',
      title: 'Primo Más Pequeño en Telecomunicaciones',
      description: 'En telecomunicaciones, los primos ayudan a evitar interferencias en señales. ¿Cuál es el primo más pequeño?',
      options: [0, 1, 2, 3],
      correct: 2,
      explanation: '2 es el primo más pequeño. Se usa en ingeniería de telecomunicaciones para códigos de error y modulación.',
      difficulty: 2
    },
    {
      id: 6,
      type: 'integer',
      title: 'Suma en Diseño Mecánico',
      description: 'Un motor tiene 8 engranajes y necesitas agregar 5 más para mejorar el torque. ¿Cuántos engranajes totales?',
      options: [11, 12, 13, 14],
      correct: 13,
      explanation: '8 + 5 = 13 engranajes. En ingeniería mecánica, los enteros se usan para sumas en diseños de mecanismos discretos.',
      difficulty: 2
    },
    {
      id: 7,
      type: 'prime',
      title: 'Identificar No Primo en Control',
      description: 'En sistemas de control, los primos se usan en feedback. ¿Cuál NO es primo?',
      options: [3, 5, 9, 13],
      correct: 9,
      explanation: '9 NO es primo (3×3). En ingeniería de control, los primos ayudan en modelado matemático y estabilidad.',
      difficulty: 2
    },
    {
      id: 8,
      type: 'integer',
      title: 'Multiplicación en Robótica',
      description: 'Cada dron requiere 6 propulsores. Para 7 drones, ¿cuántos propulsores en total?',
      options: [36, 42, 48, 54],
      correct: 42,
      explanation: '6 × 7 = 42 propulsores. En robótica, los enteros cuentan partes discretas en ensamblajes.',
      difficulty: 2
    },
    {
      id: 9,
      type: 'prime',
      title: 'Primo en Sonido',
      description: 'En ingeniería de sonido, los primos minimizan distorsión. ¿13 es primo?',
      options: ['Sí', 'No'],
      correct: 'Sí',
      explanation: 'Sí, 13 es primo. Se usa en procesamiento de audio para frecuencias y tuning.',
      difficulty: 1
    },
    {
      id: 10,
      type: 'integer',
      title: 'Resta en Inventario',
      description: 'Tenías 15 válvulas y usaste 4 en un proyecto hidráulico. ¿Cuántas quedan?',
      options: [9, 10, 11, 12],
      correct: 11,
      explanation: '15 - 4 = 11 válvulas. En ingeniería industrial, los enteros gestionan inventarios y restas en producción.',
      difficulty: 1
    },
    {
      id: 11,
      type: 'prime',
      title: 'Primo en Arquitectura',
      description: 'Los primos se usan en diseño para proporciones. ¿Cuál es primo?',
      options: [15, 17, 18, 20],
      correct: 17,
      explanation: '17 es primo. En arquitectura, ayudan en patrones y diseños modulares.',
      difficulty: 2
    },
    {
      id: 12,
      type: 'integer',
      title: 'Programación Entera en Optimización',
      description: 'En ingeniería de operaciones, optimizas rutas con enteros. Si 10 camiones entregan 2 paquetes cada uno, ¿cuántos paquetes?',
      options: [15, 20, 25, 30],
      correct: 20,
      explanation: '10 × 2 = 20 paquetes. La programación entera resuelve problemas de optimización con variables discretas.',
      difficulty: 3
    },
    {
      id: 13,
      type: 'prime',
      title: 'Primo en Generación Aleatoria',
      description: 'Los primos se usan en generadores de números aleatorios. ¿Cuál es primo?',
      options: [21, 23, 25, 27],
      correct: 23,
      explanation: '23 es primo. En ingeniería, ayudan en simulación y pruebas de software.',
      difficulty: 3
    },
    {
      id: 14,
      type: 'integer',
      title: 'Códigos de Error con Enteros',
      description: 'En ingeniería de software, códigos de error son enteros. Si un sistema tiene 8 errores y corriges 3, ¿cuántos quedan?',
      options: [4, 5, 6, 7],
      correct: 5,
      explanation: '8 - 3 = 5 errores. Los enteros se usan en codificación para valores discretos como códigos de estado.',
      difficulty: 2
    },
    {
      id: 15,
      type: 'prime',
      title: 'Primo en Física',
      description: 'En modelado físico, primos en ecuaciones. ¿29 es primo?',
      options: ['Sí', 'No'],
      correct: 'Sí',
      explanation: 'Sí, 29 es primo. Se usa en ingeniería física para constantes y simulaciones.',
      difficulty: 3
    }
  ];

  const isPrime = (num) => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  const startGame = () => {
    setGameMode('playing');
    setShowTutorial(false);
    loadChallenge();
  };

  const loadChallenge = () => {
    const availableChallenges = engineeringChallenges.filter(
      c => c.difficulty <= level
    );
    const randomChallenge = availableChallenges[
      Math.floor(Math.random() * availableChallenges.length)
    ];
    setCurrentChallenge(randomChallenge);
    setFeedback('');
  };

  const handleAnswer = (answer) => {
    if (feedback !== '') return;
    
    if (answer === currentChallenge.correct) {
      const points = currentChallenge.difficulty * 100;
      const newScore = score + points;
      setScore(newScore);
      setFeedback('¡Correcto! +' + points + ' puntos');
      
      if (newScore >= level * 300) {
        setLevel(level + 1);
        setFeedback(`¡Correcto! +${points} puntos | ¡NIVEL ${level + 1} DESBLOQUEADO!`);
        checkAchievements(level + 1);
      }
      
      setTimeout(() => {
        setFeedback('');
        loadChallenge();
      }, 4000);
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      setFeedback('Incorrecto. ' + currentChallenge.explanation);
      
      if (newLives <= 0) {
        setTimeout(() => setGameMode('gameOver'), 2000);
      } else {
        setTimeout(() => {
          setFeedback('');
          loadChallenge();
        }, 6000);
      }
    }
  };

  const checkAchievements = (lvl) => {
    const newAchievements = [...achievements];
    if (lvl === 2 && !newAchievements.includes('Aprendiz')) {
      newAchievements.push('Aprendiz de Números');
    }
    if (lvl === 3 && !newAchievements.includes('Ingeniero')) {
      newAchievements.push('Ingeniero Junior');
    }
    if (lvl === 4 && !newAchievements.includes('Experto')) {
      newAchievements.push('Experto en Primos');
    }
    setAchievements(newAchievements);
  };

  const resetGame = () => {
    setLevel(1);
    setScore(0);
    setLives(3);
    setGameMode('menu');
    setFeedback('');
  };

  if (showTutorial) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-6 flex items-center justify-center">
        <div className="max-w-3xl bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Números Primos - Ingeniería de Software</h1>
          </div>
          
          <div className="space-y-6 text-white">
            <div className="bg-blue-500/20 p-4 rounded-lg border border-blue-400/30">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                ¿Qué es un Número Primo?
              </h3>
              <p className="text-gray-200">
                Un número primo solo es divisible por 1 y por sí mismo. Ejemplos: 2, 3, 5, 7, 11, 13...
              </p>
              <p className="text-yellow-300 mt-2 font-semibold">
                En ingeniería: criptografía, telecomunicaciones, algoritmos
              </p>
            </div>

            <div className="bg-green-500/20 p-4 rounded-lg border border-green-400/30">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                ¿Qué es un Número Entero?
              </h3>
              <p className="text-gray-200">
                Números completos sin decimales: ..., -2, -1, 0, 1, 2, 3...
              </p>
              <p className="text-yellow-300 mt-2 font-semibold">
                En ingeniería: conteo de componentes, circuitos digitales, estructuras discretas
              </p>
            </div>

            <div className="bg-purple-500/20 p-4 rounded-lg border border-purple-400/30">
              <h3 className="text-xl font-bold mb-2">Cómo Jugar</h3>
              <ul className="space-y-2 text-gray-200">
                <li>• Resuelve desafíos de ingeniería usando primos y enteros</li>
                <li>• Gana puntos para subir de nivel</li>
                <li>• Tienes 3 vidas - ¡usa tu conocimiento sabiamente!</li>
                <li>• Desbloquea logros y aprende aplicaciones reales</li>
              </ul>
            </div>
          </div>

          <button
            onClick={startGame}
            className="w-full mt-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold py-4 px-6 rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all transform hover:scale-105 shadow-lg"
          >
            ¡Comenzar Aventura!
          </button>
        </div>
      </div>
    );
  }

  if (gameMode === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-6 flex items-center justify-center">
        <div className="max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Números Primos - Ingeniería de Software</h1>
          <p className="text-gray-300 mb-8">Domina los números en la ingeniería</p>
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-6 rounded-lg hover:from-green-300 hover:to-blue-400 transition-all transform hover:scale-105 shadow-lg"
          >
            Jugar
          </button>
        </div>
      </div>
    );
  }

  if (gameMode === 'gameOver') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-purple-900 to-indigo-900 p-6 flex items-center justify-center">
        <div className="max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Game Over</h1>
          <p className="text-3xl text-yellow-400 mb-2">Puntuación Final: {score}</p>
          <p className="text-xl text-gray-300 mb-6">Nivel Alcanzado: {level}</p>
          
          {achievements.length > 0 && (
            <div className="bg-yellow-500/20 p-4 rounded-lg mb-6 border border-yellow-400/30">
              <h3 className="text-white font-bold mb-2">Logros Desbloqueados:</h3>
              {achievements.map((ach, i) => (
                <div key={i} className="text-yellow-300">🏆 {ach}</div>
              ))}
            </div>
          )}
          
          <button
            onClick={resetGame}
            className="w-full bg-gradient-to-r from-blue-400 to-purple-500 text-white font-bold py-4 px-6 rounded-lg hover:from-blue-300 hover:to-purple-400 transition-all transform hover:scale-105 shadow-lg"
          >
            Jugar de Nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* HUD */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 mb-6 shadow-lg border border-white/20">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="text-white">
                <span className="text-sm">Nivel</span>
                <div className="text-2xl font-bold">{level}</div>
              </div>
              <div className="text-yellow-400">
                <span className="text-sm">Puntos</span>
                <div className="text-2xl font-bold">{score}</div>
              </div>
            </div>
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full ${
                    i < lives ? 'bg-red-500' : 'bg-gray-600'
                  } flex items-center justify-center`}
                >
                  ❤️
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Challenge */}
        {currentChallenge && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold text-white">{currentChallenge.title}</h2>
            </div>
            
            <div className="bg-white/5 p-4 rounded-lg mb-6 border border-white/10">
              <p className="text-white text-lg">{currentChallenge.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {currentChallenge.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg text-xl"
                  disabled={feedback !== ''}
                >
                  {option}
                </button>
              ))}
            </div>

            {feedback && (
              <div className={`p-4 rounded-lg border ${
                feedback.includes('Correcto')
                  ? 'bg-green-500/20 border-green-400/50 text-green-200'
                  : 'bg-red-500/20 border-red-400/50 text-red-200'
              }`}>
                <p className="font-bold text-lg">{feedback}</p>
              </div>
            )}
          </div>
        )}

        {/* Progress */}
        <div className="mt-6 bg-white/10 backdrop-blur-lg rounded-xl p-4 shadow-lg border border-white/20">
          <p className="text-white text-sm mb-2">Progreso al siguiente nivel</p>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((score % (level * 300)) / (level * 300) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return <PrimeEngineeringGame />;
}

export default App;