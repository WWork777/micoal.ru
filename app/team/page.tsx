'use client'

import { motion } from 'framer-motion'
import { 
  Linkedin, 
  Github, 
  Mail, 
  Phone, 
  MapPin,
  Award,
  BookOpen,
  Zap
} from 'lucide-react'
import Image from 'next/image'

export default function TeamPage() {
  const teamMembers = [
    {
      id: '1',
      name: 'Шуликов Константин Станиславович',
      role: 'Директор & Основатель',
      description: 'Специалист по генерации идей, СЕО, Project manager. Идейный вдохновитель и руководитель проектов.',
      longDescription: 'Руководил разработкой ПАК для петрографии коксующихся углей.',
      image: '/api/placeholder/300/300',
      email: 'shulc.kostochka@mail.ru',
      phone: '+7 (928) 326-08-53',
      location: 'Кемерово',
      experience: '3 года',
      skills: ['Генерация идей', 'СЕО', 'Project manager', 'Разработчик'],
      education: 'КузГТУ имени Т.Ф.Горбачева, 2020-2024',
      projects: ['ПАК для петрографии', 'Система мониторинга теплиц', 'Умный дом на Raspberry Pi'],
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      id: '2',
      name: 'Толстобров Ева Владимировна',
      role: 'Engineer',
      description: 'Эксперт по разработке ПАК и промышленной автоматизации с глубокими знаниями в области анализа данных',
      longDescription: 'Специалист по созданию автоматизированных комплексов для промышленности. Разработала алгоритмы анализа коксующихся углей для ПАК. Эксперт в области компьютерного зрения и машинного обучения.',
      image: '/api/placeholder/300/300',
      // email: 'maria@micoal.com',
      // phone: '+7 (999) 123-45-68',
      location: 'Москва',
      experience: '5 лет',
      skills: ['Python', 'OpenCV', 'SQLite', 'STM32', 'Компьютерное зрение', 'Анализ данных'],
      education: 'МГУ им. М.В. Ломоносова, Прикладная математика',
      projects: ['ПАК для петрографии', 'Система распознавания образцов', 'База данных результатов'],
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    },
    {
      id: '3',
      name: 'Васильчук Дмитрий Сергеевич',
      role: 'Junior Developer',
      description: 'Специалист по IoT и умным системам управления с опытом создания мобильных приложений',
      longDescription: 'Разработчик IoT решений и мобильных приложений для управления системами автоматизации. Эксперт в области интеграции различных протоколов связи и облачных сервисов.',
      image: '/api/placeholder/300/300',
      // email: 'dmitry@micoal.com',
      // phone: '+7 (999) 123-45-69',
      location: 'Москва',
      experience: '1 год',
      skills: ['ESP32', 'Raspberry Pi', 'React Native', 'MQTT', 'Node.js', 'Firebase'],
      // education: 'МФТИ, Информатика и вычислительная техника',
      projects: ['Умная теплица', 'Мобильное приложение управления', 'IoT мониторинг'],
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#'
      }
    }
  ]

  const achievements = [
    {
      icon: Award,
      title: 'Успешная реализация ПАК',
      description: 'Завершен проект автоматизированного комплекса для петрографии'
    },
    {
      icon: Zap,
      title: '10+ систем автоматизации',
      description: 'Разработано и внедрено более 10 систем автоматизации'
    },
    {
      icon: BookOpen,
      title: 'Технические статьи',
      description: 'Опубликовано 15+ технических статей и руководств'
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
            Наша <span className="text-gradient">команда</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Познакомьтесь с профессионалами, которые создают инновационные решения 
            в области автоматизации и IoT
          </motion.p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Ключевые специалисты</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Наша команда объединяет экспертов в различных областях автоматизации
            </p>
          </motion.div>

          <div className="space-y-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`card p-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} lg:flex lg:items-center lg:gap-12`}
              >
                <div className="lg:w-1/3 mb-8 lg:mb-0">
                  <div className="w-64 h-64 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-6xl font-bold text-gradient">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                
                <div className="lg:w-2/3">
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold mb-2">{member.name}</h3>
                    <p className="text-xl text-primary-600 font-medium mb-4">{member.role}</p>
                    <p className="text-gray-600 text-lg mb-6">{member.longDescription}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold mb-3">Контактная информация:</h4>
                      <div className="space-y-2 text-gray-600">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          {member.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {member.phone}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {member.location}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Образование и опыт:</h4>
                      <div className="space-y-2 text-gray-600">
                        <div><strong>Образование:</strong> {member.education}</div>
                        <div><strong>Опыт:</strong> {member.experience}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Навыки:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Ключевые проекты:</h4>
                    <ul className="space-y-1 text-gray-600">
                      {member.projects.map((project, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                          {project}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    {Object.entries(member.social).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
                      >
                        {platform === 'linkedin' && <Linkedin className="w-5 h-5" />}
                        {platform === 'github' && <Github className="w-5 h-5" />}
                        {platform === 'twitter' && <span className="text-sm font-bold">T</span>}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4 gradient-bg">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Наши достижения</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Результаты нашей работы за 2 года
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <achievement.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team */}
      <section className="py-20 px-4 bg-primary-600">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-white mb-6"
          >
            Присоединяйтесь к команде
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
          >
            Мы всегда ищем талантливых специалистов в области автоматизации и IoT
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-all duration-200"
          >
            Отправить резюме
          </motion.button>
        </div>
      </section>
    </div>
  )
} 