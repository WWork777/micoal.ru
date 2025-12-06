'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/main-logo.png"
                alt="Micoal Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-gray-400 mb-4">
              Специалисты по автоматизации и разработке под микроконтроллеры
            </p>
            <div className="flex space-x-4">
              {/* Social Media Icons */}
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <span className="text-sm font-bold">F</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <span className="text-sm font-bold">T</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <span className="text-sm font-bold">I</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/services" className="hover:text-white transition-colors">ПАК для петрографии</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Автоматизация теплиц</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Умные дома</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">IoT решения</Link></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">О нас</Link></li>
              <li><Link href="/team" className="hover:text-white transition-colors">Команда</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Карьера</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Блог</Link></li>
              <li><Link href="/legal" className="hover:text-white transition-colors">Юридическая информация</Link></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-gray-400">
              <li>shulc.kostochka@mail.ru</li>
              <li>Кемерово, Россия</li>
              <li>ОГРН: 1234200014146</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 bg-gray-800 rounded-2xl py-8 px-8 mt-10 mb-6 shadow-lg border-2 border-primary-600"
        >
          <img
            src="/fasie-logo.png"
            alt="Фонд содействия инновациям"
            className="h-20 w-auto mb-4 md:mb-0 md:mr-8 drop-shadow-xl"
            style={{ maxWidth: '320px' }}
          />
          <span className="text-white text-xl md:text-2xl font-bold text-center md:text-left leading-snug">
            Проект создан при поддержке <span className="text-primary-400">Федерального государственного бюджетного учреждения<br/>Фонд содействия развитию малых форм предприятий в научно-технической сфере</span> в рамках программы <span className="text-primary-400">"Студенческий стартап"</span> федерального проекта <span className="text-primary-400">"Платформа университетского технологического предпринимательства"</span>.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2024 Micoal. Все права защищены.</p>
        </motion.div>
      </div>
    </footer>
  )
} 