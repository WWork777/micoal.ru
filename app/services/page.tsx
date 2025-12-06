'use client'

import { motion } from 'framer-motion'
import { 
  Cpu, 
  Leaf, 
  Home, 
  Database, 
  Smartphone, 
  Globe,
  Zap,
  Shield,
  Clock,
  Users
} from 'lucide-react'
import Image from 'next/image'

export default function ServicesPage() {
  const services = [
    {
      icon: Cpu,
      title: 'Разработка под микроконтроллеры',
      description: 'Создание программного обеспечения для различных микроконтроллеров',
      features: [
        'Arduino (Uno, Nano, Mega)',
        'ESP32 и ESP8266',
        'STM32 серии',
        'Raspberry Pi',
        'Промышленные PLC'
      ],
      technologies: ['C/C++', 'Python', 'Arduino IDE', 'STM32CubeIDE', 'Raspberry Pi OS'],
      price: 'от 5,000 ₽'
    },
    {
      icon: Database,
      title: 'ПАК для петрографии',
      description: 'Автоматизированный комплекс для анализа коксующихся углей',
      features: [
        'Автоматический анализ образцов',
        'Высокоточные измерения',
        'База данных результатов',
        'Генерация отчетов',
        'Интеграция с лабораторным оборудованием'
      ],
      technologies: ['STM32', 'Python', 'SQLite', 'OpenCV', 'Matplotlib'],
      price: 'от 250,000 ₽'
    },
    {
      icon: Leaf,
      title: 'Автоматизация теплиц',
      description: 'Системы контроля климата и автоматического полива',
      features: [
        'Контроль температуры и влажности',
        'Автоматический полив',
        'Управление освещением',
        'Мониторинг через мобильное приложение',
        'Аналитика и отчеты'
      ],
      technologies: ['ESP32', 'DHT22', 'Relay Module', 'Blynk', 'MQTT'],
      price: 'от 50,000 ₽'
    },
    {
      icon: Home,
      title: 'Умные дома',
      description: 'Интегрированные системы управления домом',
      features: [
        'Управление освещением',
        'Контроль отопления и вентиляции',
        'Системы безопасности',
        'Голосовое управление',
        'Интеграция с IoT устройствами'
      ],
      technologies: ['Raspberry Pi', 'Zigbee', 'MQTT', 'Home Assistant', 'Node-RED'],
      price: 'по запросу'
    },
    {
      icon: Globe,
      title: 'IoT решения',
      description: 'Интернет вещей для промышленности и быта',
      features: [
        'Удаленный мониторинг',
        'Сбор данных с датчиков',
        'Облачная аналитика',
        'Уведомления и алерты',
        'Интеграция с существующими системами'
      ],
      technologies: ['ESP8266', 'LoRa', 'Node.js', 'InfluxDB', 'Grafana'],
      price: 'по запросу'
    },
    {
      icon: Cpu,
      title: 'Разработка устройства с корпусом',
      description: 'Проектирование, сборка и программирование устройства с индивидуальным корпусом',
      features: [
        '3D-моделирование корпуса',
        'Печать и сборка',
        'Встраивание электроники',
        'Разработка ПО',
        'Тестирование и запуск'
      ],
      technologies: ['Fusion 360', '3D-печать', 'C/C++', 'Python', 'STM32', 'ESP32'],
      price: 'от 15,000 ₽'
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Консультация',
      description: 'Обсуждение требований и техническое задание'
    },
    {
      icon: Cpu,
      title: 'Разработка',
      description: 'Создание прототипа и основной функциональности'
    },
    {
      icon: Shield,
      title: 'Тестирование',
      description: 'Проверка работоспособности и безопасности'
    },
    {
      icon: Zap,
      title: 'Внедрение',
      description: 'Установка и настройка системы на объекте'
    },
    {
      icon: Clock,
      title: 'Поддержка',
      description: 'Техническая поддержка и обновления'
    }
  ]

  return (
    <div className="min-h-screen gradient-bg">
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
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Наши <span className="text-gradient">услуги</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Полный спектр услуг по автоматизации: от разработки под микроконтроллеры 
            до создания сложных промышленных систем
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Что мы предлагаем</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Выберите подходящую услугу или закажите индивидуальное решение
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <div className="text-2xl font-bold text-primary-600">{service.price}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Возможности:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Технологии:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full btn-primary" onClick={() => window.location.href = '/contact'}>
                  Заказать услугу
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 gradient-bg">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Как мы работаем</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Прозрачный процесс разработки от идеи до внедрения
            </p>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <step.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-300 transform translate-x-4"></div>
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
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
            Готовы автоматизировать ваш процесс?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
          >
            Свяжитесь с нами для бесплатной консультации и расчета стоимости проекта
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-all duration-200"
            onClick={() => window.location.href = '/contact'}
          >
            Получить консультацию
          </motion.button>
        </div>
      </section>
    </div>
  )
} 