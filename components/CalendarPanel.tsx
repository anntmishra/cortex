'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  Video,
  Plus,
  ExternalLink,
} from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  startTime: string;
  endTime?: string;
  location?: string;
  meetingLink?: string;
  attendees?: string[];
  description?: string;
  color?: string;
}

interface CalendarPanelProps {
  events?: CalendarEvent[];
  onAddMeeting?: () => void;
  onEventClick?: (event: CalendarEvent) => void;
}

export default function CalendarPanel({
  events = [],
  onAddMeeting,
  onEventClick,
}: CalendarPanelProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'list'>('month');

  // Get calendar data
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  // Navigation
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get events for a specific day
  const getEventsForDay = (day: number) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return (
        eventDate.getDate() === day &&
        eventDate.getMonth() === month &&
        eventDate.getFullYear() === year
      );
    });
  };

  // Check if day is today
  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  // Generate calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="h-20" />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(
      <motion.div
        key={day}
        whileHover={{ scale: 1.05 }}
        className={`h-20 border border-zinc-800 rounded-lg p-2 cursor-pointer transition-colors ${
          isToday(day)
            ? 'bg-blue-600/20 border-blue-500/50'
            : 'bg-zinc-900/50 hover:bg-zinc-800/50'
        }`}
      >
        <div className="flex flex-col h-full">
          <span
            className={`text-sm font-medium ${
              isToday(day) ? 'text-blue-400' : 'text-gray-300'
            }`}
          >
            {day}
          </span>
          <div className="flex-1 overflow-hidden mt-1 space-y-0.5">
            {getEventsForDay(day).slice(0, 2).map((event, idx) => (
              <div
                key={idx}
                onClick={() => onEventClick?.(event)}
                className={`text-xs px-1.5 py-0.5 rounded truncate ${
                  event.color || 'bg-blue-600/30 text-blue-300'
                }`}
              >
                {event.startTime} {event.title}
              </div>
            ))}
            {getEventsForDay(day).length > 2 && (
              <div className="text-xs text-gray-500 px-1.5">
                +{getEventsForDay(day).length - 2} more
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  // Get upcoming events (sorted by date)
  const upcomingEvents = [...events]
    .filter(event => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-b border-zinc-800 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Calendar</h3>
              <p className="text-sm text-gray-400">{events.length} events</p>
            </div>
          </div>
          {onAddMeeting && (
            <button
              onClick={onAddMeeting}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          )}
        </div>

        {/* View Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                view === 'month'
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800 text-gray-400 hover:text-white'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                view === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800 text-gray-400 hover:text-white'
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {view === 'month' ? (
        <div className="p-4">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center space-x-3">
              <h4 className="text-lg font-semibold text-white">
                {monthNames[month]} {year}
              </h4>
              <button
                onClick={goToToday}
                className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-sm text-gray-300 hover:text-white transition-colors"
              >
                Today
              </button>
            </div>
            <button
              onClick={goToNextMonth}
              className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">{calendarDays}</div>
        </div>
      ) : (
        <div className="p-4">
          <h4 className="text-sm font-medium text-gray-400 mb-3">Upcoming Events</h4>
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8">
              <CalendarIcon className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No upcoming events</p>
              {onAddMeeting && (
                <button
                  onClick={onAddMeeting}
                  className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-medium transition-colors"
                >
                  Schedule a Meeting
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <motion.div
                  key={event.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => onEventClick?.(event)}
                  className="p-4 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 rounded-lg cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-white">{event.title}</h5>
                    <span className="text-xs text-gray-500">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>
                        {event.startTime}
                        {event.endTime && ` - ${event.endTime}`}
                      </span>
                    </div>

                    {event.location && (
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    )}

                    {event.meetingLink && (
                      <div className="flex items-center space-x-2 text-sm text-blue-400">
                        <Video className="w-4 h-4" />
                        <a
                          href={event.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="hover:underline truncate flex items-center space-x-1"
                        >
                          <span>Join Meeting</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}

                    {event.attendees && event.attendees.length > 0 && (
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <Users className="w-4 h-4" />
                        <span>{event.attendees.length} attendees</span>
                      </div>
                    )}
                  </div>

                  {event.description && (
                    <p className="mt-2 text-sm text-gray-500 line-clamp-2">
                      {event.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
