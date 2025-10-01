import { useState } from "react";
import Card from "../utils/Card";

const CalendarComponent: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const currentMonth = date.getMonth();
  const currentYear = date.getFullYear();

  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const numDays = getDaysInMonth(currentMonth, currentYear);
  const firstDayIndex = getFirstDayOfMonth(currentMonth, currentYear);

  const daysArray: (number | null)[] = Array(firstDayIndex).fill(null);
  for (let i = 1; i <= numDays; i++) {
    daysArray.push(i);
  }

  const isToday = (day: number | null) => day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  const isSelected = (day: number | null) => day === 25; // Hardcoded selection for visual match

  const monthName = new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' });

  const goToNextMonth = () => setDate(new Date(currentYear, currentMonth + 1));
  const goToPrevMonth = () => setDate(new Date(currentYear, currentMonth - 1));

  return (
    <Card className="col-span-1 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{monthName} {currentYear}</h3>
        <div className="flex space-x-2">
          <button onClick={goToPrevMonth} className="p-1 rounded-full hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <button onClick={goToNextMonth} className="p-1 rounded-full hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center text-sm font-medium text-gray-500 mb-2">
        {days.map(day => <span key={day}>{day}</span>)}
      </div>
      <div className="grid grid-cols-7 text-center flex-1">
        {daysArray.map((day, index) => (
          <div key={index} className="py-2">
            {day !== null && (
              <span
                className={`w-8 h-8 flex items-center justify-center mx-auto rounded-full text-sm font-medium cursor-pointer transition-colors
                  ${isToday(day) ? 'bg-indigo-500 text-white' : ''}
                  ${isSelected(day) ? 'bg-indigo-600 text-white shadow-lg' : ''}
                  ${!isToday(day) && !isSelected(day) ? 'text-gray-800 hover:bg-gray-100' : ''}`}
              >
                {day}
              </span>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
export default CalendarComponent;