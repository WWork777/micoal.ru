'use client'

import { motion } from 'framer-motion'
import { 
  Building, 
  FileText, 
  MapPin, 
  User, 
  Calendar,
  Mail,
  Phone,
  Award
} from 'lucide-react'

export default function LegalPage() {
  const legalInfo = {
    company: {
      name: 'ООО "МИКОАЛ"',
      shortName: 'МИКОАЛ',
      ogrn: '1234200014146',
      ogrnDate: '27 октября 2023 г.',
      inn: '4205417667',
      kpp: '420501001',
      registrationDate: '27.10.2023',
      capital: '10 000 руб.',
      director: 'Шуликов Константин Станиславович',
      directorSince: '27 октября 2023 г.',
      employees: '1 сотрудник в 2024 году',
      taxRegime: 'УСН',
      mspStatus: 'Микропредприятие',
      mspDate: '10 июля 2025 г.'
    },
    address: {
      legal: '650002, Кемеровская область, г Кемерово, б-р Имени Академика Л.С. Барбараша, зд. 1, помещ. 206',
      region: 'Кемеровская область',
      city: 'Кемерово',
      street: 'б-р Имени Академика Л.С. Барбараша',
      building: 'зд. 1, помещ. 206',
      postalCode: '650002'
    },
    activities: {
      main: 'Разработка компьютерного программного обеспечения (62.01)',
      total: '7 видов деятельности'
    },
    taxOffice: {
      name: 'Межрайонная инспекция ФНС России № 15 по Кемеровской области - Кузбассу',
      since: '27 октября 2023 г.'
    },
    codes: {
      okpo: '88099762',
      okato: '32401367000',
      oktmo: '32701000001',
      okfs: '16 - Частная собственность',
      okogu: '4210014 - Организации, учрежденные юридическими лицами или гражданами, или юридическими лицами и гражданами совместно',
      okopf: '12300 - Общества с ограниченной ответственностью'
    },
    contacts: {
      email: 'shulc.kostochka@mail.ru',
      source: 'из ЕГРЮЛ'
    }
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Юридическая <span className="text-gradient">информация</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            Полная информация о компании ООО "МИКОАЛ" согласно данным ЕГРЮЛ
          </motion.p>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Основная информация</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Данные о регистрации и деятельности компании
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="card p-8"
            >
              <div className="flex items-center mb-6">
                <Building className="w-8 h-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold">О компании</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700">Полное наименование</h4>
                  <p className="text-lg">{legalInfo.company.name}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Сокращенное наименование</h4>
                  <p className="text-lg">{legalInfo.company.shortName}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Руководитель</h4>
                  <p className="text-lg">{legalInfo.company.director}</p>
                  <p className="text-sm text-gray-600">с {legalInfo.company.directorSince}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Уставный капитал</h4>
                  <p className="text-lg">{legalInfo.company.capital}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Среднесписочная численность</h4>
                  <p className="text-lg">{legalInfo.company.employees}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="card p-8"
            >
              <div className="flex items-center mb-6">
                <FileText className="w-8 h-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold">Регистрационные данные</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700">ОГРН</h4>
                  <p className="text-lg font-mono">{legalInfo.company.ogrn}</p>
                  <p className="text-sm text-gray-600">от {legalInfo.company.ogrnDate}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">ИНН/КПП</h4>
                  <p className="text-lg font-mono">{legalInfo.company.inn} / {legalInfo.company.kpp}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Дата регистрации</h4>
                  <p className="text-lg">{legalInfo.company.registrationDate}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Налоговый режим</h4>
                  <p className="text-lg">{legalInfo.company.taxRegime}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Статус МСП</h4>
                  <p className="text-lg">{legalInfo.company.mspStatus}</p>
                  <p className="text-sm text-gray-600">присвоен {legalInfo.company.mspDate}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Address and Activities */}
      <section className="py-20 px-4 gradient-bg">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="card p-8"
            >
              <div className="flex items-center mb-6">
                <MapPin className="w-8 h-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold">Юридический адрес</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700">Полный адрес</h4>
                  <p className="text-lg">{legalInfo.address.legal}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-700">Регион</h4>
                    <p>{legalInfo.address.region}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Город</h4>
                    <p>{legalInfo.address.city}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Индекс</h4>
                    <p>{legalInfo.address.postalCode}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Улица</h4>
                    <p>{legalInfo.address.street}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="card p-8"
            >
              <div className="flex items-center mb-6">
                <Award className="w-8 h-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-bold">Виды деятельности</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-700">Основной вид деятельности</h4>
                  <p className="text-lg">{legalInfo.activities.main}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Всего видов деятельности</h4>
                  <p className="text-lg">{legalInfo.activities.total}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700">Налоговый орган</h4>
                  <p className="text-lg">{legalInfo.taxOffice.name}</p>
                  <p className="text-sm text-gray-600">с {legalInfo.taxOffice.since}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Codes */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Коды статистики</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Классификационные коды по общероссийским классификаторам
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="card p-8"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">ОКПО</h4>
                <p className="text-lg font-mono">{legalInfo.codes.okpo}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">ОКАТО</h4>
                <p className="text-lg font-mono">{legalInfo.codes.okato}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">ОКТМО</h4>
                <p className="text-lg font-mono">{legalInfo.codes.oktmo}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">ОКФС</h4>
                <p className="text-lg">{legalInfo.codes.okfs}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">ОКОГУ</h4>
                <p className="text-lg">{legalInfo.codes.okogu}</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">ОКОПФ</h4>
                <p className="text-lg">{legalInfo.codes.okopf}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4 gradient-bg">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Контактная информация</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Официальные контакты компании
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto card p-8 text-center"
          >
            <div className="flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-primary-600 mr-3" />
              <h3 className="text-2xl font-bold">Электронная почта</h3>
            </div>
            
            <p className="text-xl mb-4">{legalInfo.contacts.email}</p>
            <p className="text-sm text-gray-600">{legalInfo.contacts.source}</p>
          </motion.div>
        </div>
      </section>
    </div>
  )
} 