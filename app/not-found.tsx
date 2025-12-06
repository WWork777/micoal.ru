'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="text-9xl font-bold text-gradient mb-4">404</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Страница не найдена
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
            К сожалению, запрашиваемая страница не существует или была перемещена
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4"
        >
          <Link 
            href="/"
            className="inline-flex items-center gap-2 btn-primary"
          >
            <Home className="w-5 h-5" />
            Вернуться на главную
          </Link>
          
          <div className="text-gray-500">
            <p className="mb-4">Или перейдите к популярным разделам:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/services"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Услуги
              </Link>
              <Link 
                href="/portfolio"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Портфолио
              </Link>
              <Link 
                href="/about"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                О нас
              </Link>
              <Link 
                href="/contact"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Контакты
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
} 