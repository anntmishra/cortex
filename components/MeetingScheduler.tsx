'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Users,
  FileText,
  Download,
  ExternalLink,
  Video,
  AlertCircle,
} from 'lucide-react';

interface MeetingSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  noteTitle?: string;
  noteContent?: string;
  prefillData?: {
    title?: string;
    description?: string;
    attendees?: string[];
  };
}

export default function MeetingScheduler({
  isOpen,
  onClose,
  noteTitle,
  noteContent,
  prefillData,
}: MeetingSchedulerProps) {
  const [title, setTitle] = useState(prefillData?.title || noteTitle || '');
  const [description, setDescription] = useState(prefillData?.description || '');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [attendees, setAttendees] = useState(prefillData?.attendees?.join(', ') || '');
  const [meetingLink, setMeetingLink] = useState('');

  // Generate .ics file content
  const generateICS = () => {
    if (!title || !startDate || !startTime) {
      alert('Please fill in title, date, and start time');
      return null;
    }

    const formatDateTime = (date: string, time: string) => {
      const dateTime = new Date(`${date}T${time}`);
      return dateTime.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const start = formatDateTime(startDate, startTime);
    const end = endDate && endTime
      ? formatDateTime(endDate, endTime)
      : formatDateTime(startDate, startTime.split(':')[0] + ':' + (parseInt(startTime.split(':')[1]) + 30));

    const attendeesList = attendees
      .split(',')
      .map(email => email.trim())
      .filter(email => email.includes('@'))
      .map(email => `ATTENDEE;CN=${email};RSVP=TRUE:mailto:${email}`)
      .join('\r\n');

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Cortex//Meeting Scheduler//EN
CALSCALE:GREGORIAN
METHOD:REQUEST
BEGIN:VEVENT
UID:${Date.now()}@cortex.app
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${start}
DTEND:${end}
SUMMARY:${title}
DESCRIPTION:${description}${meetingLink ? `\\n\\nJoin Meeting: ${meetingLink}` : ''}${noteContent ? `\\n\\nFrom Note:\\n${noteContent.slice(0, 500)}` : ''}
LOCATION:${location || (meetingLink ? 'Online' : '')}
STATUS:CONFIRMED
SEQUENCE:0
${attendeesList}
END:VEVENT
END:VCALENDAR`;

    return icsContent;
  };

  // Download .ics file
  const handleDownloadICS = () => {
    const icsContent = generateICS();
    if (!icsContent) return;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/[^a-z0-9]/gi, '_')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Add to Google Calendar
  const handleGoogleCalendar = () => {
    if (!title || !startDate || !startTime) {
      alert('Please fill in title, date, and start time');
      return;
    }

    const formatGoogleDateTime = (date: string, time: string) => {
      return new Date(`${date}T${time}`).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const start = formatGoogleDateTime(startDate, startTime);
    const end = endDate && endTime
      ? formatGoogleDateTime(endDate, endTime)
      : formatGoogleDateTime(startDate, startTime.split(':')[0] + ':' + (parseInt(startTime.split(':')[1]) + 30));

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${start}/${end}`,
      details: `${description}${meetingLink ? `\n\nJoin Meeting: ${meetingLink}` : ''}${noteContent ? `\n\nFrom Note:\n${noteContent.slice(0, 500)}` : ''}`,
      location: location || (meetingLink ? 'Online' : ''),
    });

    if (attendees) {
      params.append('add', attendees.replace(/\s/g, ''));
    }

    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank');
  };

  // Add to Outlook Calendar
  const handleOutlookCalendar = () => {
    if (!title || !startDate || !startTime) {
      alert('Please fill in title, date, and start time');
      return;
    }

    const formatOutlookDateTime = (date: string, time: string) => {
      return new Date(`${date}T${time}`).toISOString();
    };

    const start = formatOutlookDateTime(startDate, startTime);
    const end = endDate && endTime
      ? formatOutlookDateTime(endDate, endTime)
      : formatOutlookDateTime(startDate, startTime.split(':')[0] + ':' + (parseInt(startTime.split(':')[1]) + 30));

    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      startdt: start,
      enddt: end,
      subject: title,
      body: `${description}${meetingLink ? `\n\nJoin Meeting: ${meetingLink}` : ''}${noteContent ? `\n\nFrom Note:\n${noteContent.slice(0, 500)}` : ''}`,
      location: location || (meetingLink ? 'Online' : ''),
    });

    if (attendees) {
      params.append('to', attendees.replace(/\s/g, ''));
    }

    window.open(`https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-zinc-800">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600/20 to-indigo-600/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Schedule Meeting</h2>
                    <p className="text-sm text-gray-400">Add to your calendar</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Meeting Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Team Sync Meeting"
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Start Time *
                    </label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      End Date (optional)
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      End Time (optional)
                    </label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Conference Room A or City, Country"
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Meeting Link */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Video className="w-4 h-4 inline mr-1" />
                    Meeting Link (Zoom, Teams, Meet)
                  </label>
                  <input
                    type="url"
                    value={meetingLink}
                    onChange={(e) => setMeetingLink(e.target.value)}
                    placeholder="https://zoom.us/j/123456789"
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Attendees */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Users className="w-4 h-4 inline mr-1" />
                    Attendees (comma-separated emails)
                  </label>
                  <input
                    type="text"
                    value={attendees}
                    onChange={(e) => setAttendees(e.target.value)}
                    placeholder="john@example.com, jane@example.com"
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <FileText className="w-4 h-4 inline mr-1" />
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Meeting agenda, notes, or details..."
                    rows={4}
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                {/* Info */}
                <div className="flex items-start space-x-2 p-3 bg-blue-600/10 border border-blue-500/30 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-300">
                    {noteContent && 'Note content will be included in the meeting description. '}
                    Default duration is 30 minutes if end time is not specified.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 border-t border-zinc-800 bg-zinc-900/50">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={handleGoogleCalendar}
                    disabled={!title || !startDate || !startTime}
                    className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Google Calendar</span>
                  </button>
                  <button
                    onClick={handleOutlookCalendar}
                    disabled={!title || !startDate || !startTime}
                    className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Outlook</span>
                  </button>
                  <button
                    onClick={handleDownloadICS}
                    disabled={!title || !startDate || !startTime}
                    className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm font-medium transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download .ics</span>
                  </button>
                </div>
                <p className="text-xs text-gray-500 text-center mt-3">
                  Choose your preferred calendar app to add this meeting
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
