'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const scenes = [
  {
    id: 1,
    duration: 2000,
    text: 'كلنا نضيع أحيانًا…',
    background: 'radial-gradient(circle at center, #1a1a2e 0%, #000000 100%)',
    image: null,
  },
  {
    id: 2,
    duration: 2000,
    text: 'لكن دائمًا هناك بوصلة تعيدنا للطريق الصحيح.',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    image: '🧭',
  },
  {
    id: 3,
    duration: 3000,
    text: 'بوصلة الحياة…',
    background: 'radial-gradient(circle at center, #f093fb 0%, #f5576c 100%)',
    image: '✨',
  },
  {
    id: 4,
    duration: 3000,
    text: '7 خطوات تعيد توازنك وتفتح لك باب الازدهار.',
    background: 'linear-gradient(to right, #fa709a 0%, #fee140 100%)',
    image: '📖',
  },
  {
    id: 5,
    duration: 3000,
    text: 'رحلة تغيير حقيقية… تبدأ الآن.',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    image: '🚀',
  },
]

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!isPlaying) return

    const timer = setTimeout(() => {
      if (currentScene < scenes.length - 1) {
        setCurrentScene(currentScene + 1)
      } else {
        setIsPlaying(false)
        setCurrentScene(0)
      }
    }, scenes[currentScene].duration)

    return () => clearTimeout(timer)
  }, [currentScene, isPlaying])

  const handleStart = () => {
    setIsPlaying(true)
    setCurrentScene(0)
  }

  const handleRestart = () => {
    setIsPlaying(true)
    setCurrentScene(0)
  }

  const totalDuration = scenes.reduce((acc, scene) => acc + scene.duration, 0)
  const elapsed = scenes.slice(0, currentScene).reduce((acc, scene) => acc + scene.duration, 0)
  const progress = (elapsed / totalDuration) * 100

  return (
    <main style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {!isPlaying && currentScene === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '2rem',
          }}
        >
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              fontWeight: 800,
              marginBottom: '1rem',
              textAlign: 'center',
              textShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            بوصلة الحياة
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              fontSize: 'clamp(1rem, 3vw, 1.5rem)',
              marginBottom: '3rem',
              textAlign: 'center',
              maxWidth: '600px',
            }}
          >
            قصة مصورة ملهمة في 12-15 ثانية
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            style={{
              padding: '1.5rem 4rem',
              fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
              fontWeight: 700,
              background: '#fff',
              color: '#667eea',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              fontFamily: 'Cairo, sans-serif',
            }}
          >
            ▶ ابدأ المشاهدة
          </motion.button>
        </motion.div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: scenes[currentScene].background,
                padding: '2rem',
                position: 'relative',
              }}
            >
              {scenes[currentScene].image && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, type: 'spring' }}
                  style={{
                    fontSize: 'clamp(4rem, 15vw, 10rem)',
                    marginBottom: '2rem',
                    filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))',
                  }}
                >
                  {scenes[currentScene].image}
                </motion.div>
              )}

              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                style={{
                  fontSize: 'clamp(1.5rem, 5vw, 3rem)',
                  fontWeight: 700,
                  textAlign: 'center',
                  maxWidth: '900px',
                  lineHeight: 1.6,
                  textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                  padding: '0 1rem',
                }}
              >
                {scenes[currentScene].text}
              </motion.h2>

              {!isPlaying && currentScene === scenes.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRestart}
                  style={{
                    marginTop: '3rem',
                    padding: '1rem 3rem',
                    fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                    fontWeight: 700,
                    background: 'rgba(255,255,255,0.9)',
                    color: '#667eea',
                    border: 'none',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                    fontFamily: 'Cairo, sans-serif',
                  }}
                >
                  🔄 أعد المشاهدة
                </motion.button>
              )}
            </motion.div>
          </AnimatePresence>

          {isPlaying && (
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '6px',
                background: 'rgba(0,0,0,0.3)',
              }}
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(to right, #fff, #ffd700)',
                  boxShadow: '0 0 10px rgba(255,215,0,0.5)',
                }}
              />
            </div>
          )}
        </>
      )}
    </main>
  )
}
