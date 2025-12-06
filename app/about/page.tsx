'use client'

import { motion } from 'framer-motion'
import { Users, Target, Award, Heart } from 'lucide-react'
import Image from 'next/image'

export default function AboutPage() {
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
            О <span className="text-gradient">компании</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Мы специализируемся на разработке систем автоматизации под микроконтроллеры, 
            включая наш флагманский проект - ПАК для петрографии коксующихся углей
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Наша миссия</h2>
              <p className="text-lg text-gray-600 mb-6">
                Создавать инновационные системы автоматизации, которые повышают 
                эффективность производственных процессов и качество продукции.
              </p>
              <p className="text-gray-600">
                Мы верим, что автоматизация должна быть надежной, 
                точной и доступной для различных отраслей промышленности.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-secondary-600" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Наше видение</h2>
              <p className="text-lg text-gray-600 mb-6">
                Стать ведущей компанией в области автоматизации промышленных процессов, 
                известной своими инновационными решениями и высоким качеством.
              </p>
              <p className="text-gray-600">
                Мы стремимся создавать системы, которые не только 
                автоматизируют текущие процессы, но и открывают новые возможности.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 gradient-bg">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Наши ценности</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Принципы, которыми мы руководствуемся в нашей работе
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: 'Точность',
                description: 'Высокая точность измерений и анализа данных'
              },
              {
                icon: Users,
                title: 'Надежность',
                description: 'Стабильная работа систем в любых условиях'
              },
              {
                icon: Target,
                title: 'Инновации',
                description: 'Внедрение передовых технологий автоматизации'
              },
              {
                icon: Award,
                title: 'Эффективность',
                description: 'Повышение производительности производственных процессов'
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Наша команда</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Познакомьтесь с профессионалами, которые создают ваши проекты
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Шуликов Константин Станиславович',
                role: 'Директор & Основатель',
                description: 'Специалист по микроконтроллерам и системам автоматизации'
              },
              {
                name: 'Мария Сидорова',
                role: 'Lead Engineer',
                description: 'Эксперт по разработке ПАК и промышленной автоматизации'
              },
              {
                name: 'Дмитрий Козлов',
                role: 'Senior Developer',
                description: 'Специалист по IoT и умным системам управления'
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
} 