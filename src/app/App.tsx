import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { Calendar, Clock, Users, TrendingUp, Phone, Mail, MapPin, Star, Plus, X, CheckCircle } from "lucide-react";

const trainerInfo = {
  name: "Алексей Петров",
  specialization: "Силовые тренировки и набор мышечной массы",
  experience: "8 лет",
  rating: 4.9,
  reviews: 127,
  phone: "+7 (999) 123-45-67",
  email: "a.petrov@fitnessclub.ru",
  location: "Фитнес Клуб, зал №2",
};

const initialSchedule = [
  {
    id: 1,
    time: "08:00",
    client: "Иван Иванов",
    phone: "+7 (999) 111-11-11",
    type: "Персональная тренировка",
    status: "confirmed",
    notes: "Работа над грудными мышцами",
  },
  {
    id: 2,
    time: "10:00",
    client: "Мария Петрова",
    phone: "+7 (999) 222-22-22",
    type: "Персональная тренировка",
    status: "confirmed",
    notes: "Упражнения на ноги",
  },
  {
    id: 3,
    time: "12:00",
    type: "Обеденный перерыв",
    status: "break",
  },
  {
    id: 4,
    time: "14:00",
    client: "Групповое занятие",
    type: "Функциональный тренинг",
    status: "confirmed",
    participants: 8,
    maxParticipants: 12,
  },
  {
    id: 5,
    time: "16:00",
    client: "Дмитрий Козлов",
    phone: "+7 (999) 333-33-33",
    type: "Персональная тренировка",
    status: "confirmed",
    notes: "Тренировка спины и бицепса",
  },
  {
    id: 6,
    time: "18:00",
    type: "Свободное время",
    status: "available",
  },
  {
    id: 7,
    time: "20:00",
    client: "Анна Смирнова",
    phone: "+7 (999) 444-44-44",
    type: "Персональная тренировка",
    status: "pending",
    notes: "Первая тренировка",
  },
];

const weekSchedule = [
  { day: "Понедельник", date: "3 марта", sessions: 6, clients: 12 },
  { day: "Вторник", date: "4 марта", sessions: 5, clients: 10 },
  { day: "Среда", date: "5 марта", sessions: 7, clients: 14 },
  { day: "Четверг", date: "6 марта", sessions: 6, clients: 11 },
  { day: "Пятница", date: "7 марта", sessions: 5, clients: 9 },
  { day: "Суббота", date: "8 марта", sessions: 4, clients: 8 },
  { day: "Воскресенье", date: "9 марта", sessions: 0, clients: 0 },
];

const activeClients = [
  {
    id: 1,
    name: "Иван Иванов",
    phone: "+7 (999) 111-11-11",
    email: "ivanov@mail.com",
    sessions: 28,
    lastVisit: "Сегодня",
    goal: "Набор мышечной массы",
    progress: 75,
  },
  {
    id: 2,
    name: "Мария Петрова",
    phone: "+7 (999) 222-22-22",
    email: "petrova@mail.com",
    sessions: 15,
    lastVisit: "Вчера",
    goal: "Снижение веса",
    progress: 60,
  },
  {
    id: 3,
    name: "Дмитрий Козлов",
    phone: "+7 (999) 333-33-33",
    email: "kozlov@mail.com",
    sessions: 12,
    lastVisit: "2 дня назад",
    goal: "Общая физическая подготовка",
    progress: 45,
  },
  {
    id: 4,
    name: "Анна Смирнова",
    phone: "+7 (999) 444-44-44",
    email: "smirnova@mail.com",
    sessions: 2,
    lastVisit: "5 дней назад",
    goal: "Улучшение выносливости",
    progress: 15,
  },
];

export default function App() {
  const [schedule, setSchedule] = useState(initialSchedule);
  const [selectedClient, setSelectedClient] = useState<typeof activeClients[0] | null>(null);

  const confirmSession = (id: number) => {
    setSchedule(schedule.map(s => s.id === id ? { ...s, status: "confirmed" } : s));
  };

  const cancelSession = (id: number) => {
    setSchedule(schedule.map(s => s.id === id ? { ...s, status: "cancelled" } : s));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="w-24 h-24 border-4 border-white shadow-xl">
              <AvatarFallback className="bg-blue-700 text-white text-3xl">
                {trainerInfo.name.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{trainerInfo.name}</h1>
              <p className="text-blue-100 text-lg mb-3">{trainerInfo.specialization}</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Опыт: {trainerInfo.experience}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{trainerInfo.rating} ({trainerInfo.reviews} отзывов)</span>
                </div>
              </div>
            </div>
            <div className="text-sm space-y-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{trainerInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{trainerInfo.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{trainerInfo.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-sm hover:shadow-md transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Тренировок сегодня</p>
                  <p className="text-3xl font-bold text-blue-600">5</p>
                </div>
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Клиентов на неделе</p>
                  <p className="text-3xl font-bold text-green-600">64</p>
                </div>
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-7 h-7 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Активных клиентов</p>
                  <p className="text-3xl font-bold text-purple-600">42</p>
                </div>
                <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Средний рейтинг</p>
                  <p className="text-3xl font-bold text-yellow-600">{trainerInfo.rating}</p>
                </div>
                <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="w-7 h-7 text-yellow-600 fill-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Расписание</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="today">
                  <TabsList className="mb-6 w-full">
                    <TabsTrigger value="today" className="flex-1">Сегодня</TabsTrigger>
                    <TabsTrigger value="week" className="flex-1">Неделя</TabsTrigger>
                  </TabsList>

                  <TabsContent value="today" className="space-y-3">
                    {schedule.map((slot) => (
                      <div
                        key={slot.id}
                        className={`p-5 rounded-xl border-2 transition ${
                          slot.status === "confirmed"
                            ? "border-blue-200 bg-blue-50"
                            : slot.status === "pending"
                            ? "border-yellow-200 bg-yellow-50"
                            : slot.status === "break"
                            ? "border-gray-200 bg-gray-50"
                            : slot.status === "cancelled"
                            ? "border-red-200 bg-red-50 opacity-60"
                            : "border-gray-200 bg-white"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4 flex-1">
                            <div className="flex items-center gap-2 text-gray-700 font-bold min-w-[70px]">
                              <Clock className="w-5 h-5" />
                              {slot.time}
                            </div>
                            <div className="flex-1">
                              {slot.client && (
                                <div className="font-semibold text-lg mb-1">{slot.client}</div>
                              )}
                              <div className="text-sm text-gray-600 mb-2">{slot.type}</div>
                              {slot.phone && (
                                <div className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  {slot.phone}
                                </div>
                              )}
                              {slot.notes && (
                                <div className="text-sm text-gray-600 mt-2 p-2 bg-white rounded border">
                                  📝 {slot.notes}
                                </div>
                              )}
                              {slot.participants && (
                                <div className="text-sm text-gray-600 mt-2">
                                  👥 Записано: {slot.participants} / {slot.maxParticipants} чел.
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            {slot.status === "confirmed" && (
                              <Badge className="bg-green-600">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Подтверждена
                              </Badge>
                            )}
                            {slot.status === "pending" && (
                              <div className="flex flex-col gap-2">
                                <Badge className="bg-yellow-600">Ожидает</Badge>
                                <Button
                                  size="sm"
                                  onClick={() => confirmSession(slot.id)}
                                  className="text-xs"
                                >
                                  Подтвердить
                                </Button>
                              </div>
                            )}
                            {slot.status === "available" && (
                              <Badge variant="outline" className="border-gray-400">Свободно</Badge>
                            )}
                            {slot.status === "cancelled" && (
                              <Badge className="bg-red-600">Отменена</Badge>
                            )}
                            {slot.status === "confirmed" && slot.client && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                onClick={() => cancelSession(slot.id)}
                              >
                                <X className="w-3 h-3 mr-1" />
                                Отменить
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="week" className="space-y-3">
                    {weekSchedule.map((day, index) => (
                      <div
                        key={index}
                        className="p-5 rounded-xl border-2 border-gray-200 bg-white hover:border-blue-300 transition"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold text-lg mb-1">{day.day}</div>
                            <div className="text-sm text-gray-600">{day.date}</div>
                            <div className="text-sm text-gray-600 mt-2">
                              {day.sessions > 0 ? (
                                <>
                                  📅 {day.sessions} тренировок • 👥 {day.clients} клиентов
                                </>
                              ) : (
                                <span className="text-gray-400">Выходной</span>
                              )}
                            </div>
                          </div>
                          {day.sessions > 0 && (
                            <Badge variant="outline" className="text-base px-4 py-2">
                              {day.sessions} занятий
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Активные клиенты</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeClients.map((client) => (
                  <Dialog key={client.id}>
                    <DialogTrigger asChild>
                      <div
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition border border-transparent hover:border-blue-200"
                        onClick={() => setSelectedClient(client)}
                      >
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-blue-600 text-white">
                            {client.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold">{client.name}</div>
                          <div className="text-xs text-gray-600">
                            {client.sessions} тренировок
                          </div>
                          <div className="text-xs text-gray-500">{client.lastVisit}</div>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Информация о клиенте</DialogTitle>
                      </DialogHeader>
                      {selectedClient && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-16 h-16">
                              <AvatarFallback className="bg-blue-600 text-white text-xl">
                                {selectedClient.name.split(" ").map((n) => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-bold text-lg">{selectedClient.name}</h3>
                              <p className="text-sm text-gray-600">Клиент</p>
                            </div>
                          </div>

                          <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="w-4 h-4 text-gray-600" />
                              <span>{selectedClient.phone}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="w-4 h-4 text-gray-600" />
                              <span>{selectedClient.email}</span>
                            </div>
                          </div>

                          <div>
                            <Label className="text-sm text-gray-600">Цель тренировок</Label>
                            <p className="font-semibold mt-1">{selectedClient.goal}</p>
                          </div>

                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <Label className="text-gray-600">Прогресс</Label>
                              <span className="font-semibold">{selectedClient.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full transition-all"
                                style={{ width: `${selectedClient.progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="bg-blue-50 p-3 rounded-lg">
                              <p className="text-2xl font-bold text-blue-600">{selectedClient.sessions}</p>
                              <p className="text-xs text-gray-600">Тренировок</p>
                            </div>
                            <div className="bg-green-50 p-3 rounded-lg">
                              <p className="text-sm text-gray-600">Последний визит</p>
                              <p className="font-semibold text-green-600">{selectedClient.lastVisit}</p>
                            </div>
                          </div>

                          <div>
                            <Label className="mb-2 block">Заметки</Label>
                            <Textarea
                              placeholder="Добавьте заметки о клиенте..."
                              className="resize-none"
                              rows={3}
                            />
                          </div>

                          <Button className="w-full">
                            <Plus className="w-4 h-4 mr-2" />
                            Запланировать тренировку
                          </Button>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
