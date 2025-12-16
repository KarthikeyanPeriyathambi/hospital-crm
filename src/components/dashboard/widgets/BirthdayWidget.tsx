import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Gift } from 'lucide-react';

export const BirthdayWidget = () => {
  // Mock data - in real app, filter from patients/employees based on today's date
  const birthdays = [
    { name: 'Dr. Sarah Wilson', role: 'Doctor', age: 46 },
    { name: 'Timmy Fox', role: 'Patient', age: 9 },
  ];

  return (
    <Card className="h-full bg-gradient-to-br from-pink-50 to-purple-50 border-pink-100">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-pink-700">
          <Gift className="h-4 w-4" /> Today's Birthdays
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {birthdays.length > 0 ? (
            birthdays.map((person, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white/60 p-2 rounded-lg border border-pink-100/50">
                <div className="h-8 w-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-xs">
                  {person.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{person.name}</p>
                  <p className="text-xs text-slate-500">{person.role} • Turns {person.age}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500 italic">No birthdays today.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
