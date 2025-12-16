import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockFeedback, mockComplaints } from '../../data/mockCRM';
import { Star, AlertCircle, CheckCircle } from 'lucide-react';

export const FeedbackComplaints = () => {
  const [activeTab, setActiveTab] = useState<'Feedback' | 'Complaints'>('Feedback');

  return (
    <div className="space-y-6 container mx-auto p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Feedback & Complaints</h1>
          <p className="text-slate-500">Manage patient satisfaction and resolve issues.</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          {['Feedback', 'Complaints'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === tab ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Feedback' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockFeedback.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{item.patientName}</h3>
                  <span className="text-xs text-slate-500">{item.date}</span>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < item.rating ? 'text-yellow-400 fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-slate-600 italic">"{item.comment}"</p>
                <div className="mt-4 text-xs font-medium text-slate-500 bg-slate-100 inline-block px-2 py-1 rounded">
                  Source: {item.source}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'Complaints' && (
        <div className="space-y-4">
          {mockComplaints.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg text-slate-900">{item.subject}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        item.priority === 'High' ? 'bg-red-100 text-red-700' : 
                        item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {item.priority}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">From: {item.complainantName} • {item.date}</p>
                    <p className="text-slate-700">{item.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 min-w-[150px]">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'
                    }`}>
                      {item.status}
                    </span>
                    {item.status !== 'Resolved' && (
                      <Button size="sm" variant="outline" className="w-full">Resolve</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
