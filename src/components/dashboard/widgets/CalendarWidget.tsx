import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns';
import { cn } from '../../../lib/utils';

export const CalendarWidget = () => {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Add empty placeholders for start of week alignment if needed
  const startDayOfWeek = monthStart.getDay(); 
  const emptyDays = Array(startDayOfWeek).fill(null);

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-slate-500" /> Calendar
        </CardTitle>
        <div className="flex items-center gap-1">
          <button onClick={prevMonth} className="p-1 hover:bg-slate-100 rounded-full">
            <ChevronLeft className="h-4 w-4 text-slate-500" />
          </button>
          <span className="text-xs font-semibold w-24 text-center">
            {format(currentMonth, 'MMMM yyyy')}
          </span>
          <button onClick={nextMonth} className="p-1 hover:bg-slate-100 rounded-full">
            <ChevronRight className="h-4 w-4 text-slate-500" />
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 text-center text-xs mb-2 text-slate-500">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
            <div key={d} className="py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {emptyDays.map((_, i) => <div key={`empty-${i}`} />)}
          {days.map(day => (
            <div 
              key={day.toISOString()} 
              className={cn(
                "h-8 w-8 flex items-center justify-center rounded-full text-xs cursor-pointer hover:bg-slate-100 transition-colors",
                isToday(day) && "bg-blue-600 text-white hover:bg-blue-700 font-bold",
                !isToday(day) && "text-slate-700"
              )}
            >
              {format(day, 'd')}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
