'use client'

import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Code, 
  Palette, 
  Zap, 
  Shield, 
  Smartphone,
  Globe,
  Users,
  Star,
  CheckCircle
} from 'lucide-react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Image
              src="/main-logo.png"
              alt="Micoal Logo"
              width={200}
              height={67}
              className="h-16 w-auto mx-auto"
              priority
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-gradient">Инновационные</span> решения
            <br />
            для автоматизации
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            Специализируемся на разработке под микроконтроллеры, автоматизации теплиц, 
            умных домах и создании ПАК для петрографии коксующихся углей.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/contact" className="btn-primary flex items-center gap-2">
              Начать проект
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/portfolio" className="btn-secondary">
              Посмотреть работы
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Почему выбирают нас</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Мы используем современные микроконтроллеры и передовые технологии для создания 
              надежных систем автоматизации
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: 'Разработка под МК',
                description: 'Arduino, ESP32, STM32, Raspberry Pi'
              },
              {
                icon: Palette,
                title: 'Автоматизация теплиц',
                description: 'Системы контроля климата и полива'
              },
              {
                icon: Zap,
                title: 'Умные дома',
                description: 'Интеграция IoT устройств и датчиков'
              },
              {
                icon: Shield,
                title: 'ПАК для петрографии',
                description: 'Автоматизированный анализ коксующихся углей'
              },
              {
                icon: Smartphone,
                title: 'Мобильные приложения',
                description: 'Управление системами через смартфон'
              },
              {
                icon: Globe,
                title: 'Веб-интерфейсы',
                description: 'Мониторинг и управление через браузер'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8 text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 gradient-bg">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: '1', label: 'Реализованный ПАК' },
              { number: '10+', label: 'Систем автоматизации' },
              { number: '24/7', label: 'Мониторинг' },
              { number: '2+', label: 'Года опыта' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary-600">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-white mb-6"
          >
            Готовы начать свой проект?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
          >
            Свяжитесь с нами и получите бесплатную консультацию по вашему проекту
          </motion.p>
          <Link
            href="/contact"
            className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-all duration-200 inline-block"
          >
            Связаться с нами
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
} 