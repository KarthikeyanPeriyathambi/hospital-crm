import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { mockCommLogs } from '../../data/mockCRM';
import { Send, MessageSquare, Mail, Phone, CheckCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const CommunicationCenter = () => {
  const [searchParams] = useSearchParams();
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState('SMS');

  useEffect(() => {
    const prefillRecipient = searchParams.get('recipient');
    if (prefillRecipient) {
      setRecipient(prefillRecipient);
    }
  }, [searchParams]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`${channel} sent to ${recipient} successfully!`);
    setRecipient('');
    setMessage('');
  };

  return (
    <div className="space-y-6 container mx-auto p-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Communication Center</h1>
        <p className="text-slate-500">Send notifications and view communication logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Send Message Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Compose Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSend} className="space-y-4">
              <div className="space-y-2">
                <Label>Channel</Label>
                <div className="flex gap-2">
                  {['SMS', 'Email', 'WhatsApp'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setChannel(c)}
                      className={`flex-1 py-2 text-sm font-medium rounded-md border ${
                        channel === c ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Recipient (Name or Phone/Email)</Label>
                <Input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. Robert Fox" required />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <textarea 
                  className="flex min-h-[120px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                <Send className="h-4 w-4 mr-2" /> Send {channel}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Logs */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Communication Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCommLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-4 p-4 border rounded-lg bg-slate-50">
                  <div className={`p-2 rounded-full ${
                    log.type === 'SMS' ? 'bg-blue-100 text-blue-600' :
                    log.type === 'Email' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {log.type === 'SMS' && <MessageSquare className="h-4 w-4" />}
                    {log.type === 'Email' && <Mail className="h-4 w-4" />}
                    {log.type === 'WhatsApp' && <Phone className="h-4 w-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-semibold text-slate-900">{log.recipient}</h4>
                      <span className="text-xs text-slate-500">{log.timestamp}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{log.message}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs font-medium text-green-600">
                      <CheckCircle className="h-3 w-3" /> {log.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
