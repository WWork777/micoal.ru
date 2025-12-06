'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Globe } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const projects = [
    {
      title: 'ПАК для петрографии',
      description: 'Автоматизированный комплекс для анализа коксующихся углей с высокой точностью измерений',
      technologies: ['Arduino', 'STM32', 'Python', 'SQLite'],
      image: '/api/placeholder/400/300',
      liveUrl: '#',
      githubUrl: '#',
      category: 'ПАК'
    },
    {
      title: 'Умная теплица',
      description: 'Система автоматического контроля климата, полива и освещения для теплиц',
      technologies: ['ESP32', 'DHT22', 'Relay Module', 'Blynk'],
      image: '/api/placeholder/400/300',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Теплицы'
    },
    {
      title: 'Умный дом',
      description: 'Интегрированная система управления освещением, отоплением и безопасностью',
      technologies: ['Raspberry Pi', 'Zigbee', 'MQTT', 'Home Assistant'],
      image: '/api/placeholder/400/300',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Умный дом'
    },
    {
      title: 'IoT мониторинг',
      description: 'Система удаленного мониторинга промышленного оборудования',
      technologies: ['ESP8266', 'LoRa', 'Node.js', 'InfluxDB'],
      image: '/api/placeholder/400/300',
      liveUrl: '#',
      githubUrl: '#',
      category: 'IoT'
    },
    {
      title: 'Автоматизация производства',
      description: 'Система контроля качества и автоматизации производственной линии',
      technologies: ['PLC', 'SCADA', 'OPC UA', 'SQL Server'],
      image: '/api/placeholder/400/300',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Промышленность'
    },
    {
      title: 'Метеостанция',
      description: 'Автоматическая метеостанция с передачей данных в облако',
      technologies: ['Arduino Nano', 'BME280', 'WiFi Module', 'ThingSpeak'],
      image: '/api/placeholder/400/300',
      liveUrl: '#',
      githubUrl: '#',
      category: 'IoT'
    }
  ]

  const categories = ['All', 'ПАК', 'Теплицы', 'Умный дом', 'IoT', 'Промышленность']

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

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
            Наши <span className="text-gradient">проекты</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Посмотрите на наши реализованные проекты систем автоматизации. 
            От ПАК для петрографии до умных теплиц - каждый проект уникален.
          </motion.p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-primary-100 hover:text-primary-600'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                    <span className="text-4xl font-bold text-gradient">{project.title[0]}</span>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex gap-4">
                      <a
                        href={project.liveUrl}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-200"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                      <a
                        href={project.githubUrl}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-200"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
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
            Готовы создать что-то удивительное?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
          >
            Давайте обсудим ваш проект и создадим что-то уникальное вместе
          </motion.p>
          <Link
            href="/contact"
            className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-all duration-200 inline-block"
          >
            Обсудить проект
          </Link>
        </div>
      </section>
    </div>
  )
} 