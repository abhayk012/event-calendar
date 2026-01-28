import { useState, useMemo, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  PartyPopper,
  Briefcase,
  Music,
  Utensils,
  User,
  CalendarCheck,
  Star,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export interface EventData {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  avatar?: string;
  eventBg?: string;
  borderL?: string;
  status?: string;
  type?:
    | "meeting"
    | "booking"
    | "concert"
    | "party"
    | "food"
    | "private"
    | "show"
    | string;
}

export interface StatusColors {
  [status: string]: {
    bg: string;
    border: string;
    text: string;
  };
}

export interface EventCalendarProps {
  events?: EventData[];
  initialDate?: Date;
  className?: string;
  theme?: string;
  type?: EventData["type"];
  mode?: "light" | "dark";
  showThemeToggle?: boolean;
  statusColors?: StatusColors;
  onEventClick?: (event: EventData) => void;
  onCellClick?: (date: string) => void;
}

const DEFAULT_STATUS_COLORS: StatusColors = {
  pending: { bg: "#FEFCE8", border: "#EAB308", text: "#854D0E" },
  rejected: { bg: "#FEF2F2", border: "#EF4444", text: "#991B1B" },
  completed: { bg: "#F0FDF4", border: "#22C55E", text: "#166534" },
  success: { bg: "#F0FDF4", border: "#22C55E", text: "#166534" },
};

const PREDEFINED_TYPES: Record<string, { boxColor: string; icon: any }> = {
  meeting: { boxColor: "bg-blue-500", icon: Briefcase },
  booking: { boxColor: "bg-emerald-500", icon: CalendarCheck },
  concert: { boxColor: "bg-purple-500", icon: Music },
  party: { boxColor: "bg-pink-500", icon: PartyPopper },
  food: { boxColor: "bg-amber-500", icon: Utensils },
  show: { boxColor: "bg-rose-500", icon: Star },
  private: { boxColor: "bg-slate-500", icon: User },
};

const BOX_COLORS = [
  "bg-pink-500",
  "bg-orange-500",
  "bg-blue-500",
  "bg-purple-500",
  "bg-emerald-500",
  "bg-rose-500",
];

export const EventCalendar = ({
  events = [],
  initialDate = new Date(),
  className = "",
  theme = "#3B82F6",
  type: globalType = "",
  mode = "light",
  showThemeToggle = false,
  statusColors = {},
  onEventClick,
  onCellClick,
}: EventCalendarProps) => {
  const [viewDate, setViewDate] = useState(initialDate);
  const [localMode, setLocalMode] = useState<"light" | "dark">(mode);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [expandedCells, setExpandedCells] = useState<string[]>([]);

  useEffect(() => {
    setLocalMode(mode);
  }, [mode]);

  const isDark = localMode === "dark";

  const resolveColor = (color: string) => {
    if (!color) return { className: "", style: {} };
    const isHexOrRgb =
      color.startsWith("#") ||
      color.startsWith("rgb") ||
      color.startsWith("hsl");
    if (isHexOrRgb) return { className: "", style: { backgroundColor: color } };

    // Support basic tailwind colors without bg- prefix
    const tailwindColors = [
      "slate",
      "gray",
      "zinc",
      "neutral",
      "stone",
      "red",
      "orange",
      "amber",
      "yellow",
      "lime",
      "green",
      "emerald",
      "teal",
      "cyan",
      "sky",
      "blue",
      "indigo",
      "violet",
      "purple",
      "fuchsia",
      "pink",
      "rose",
    ];
    const parts = color.split("-");
    if (parts.length >= 2 && tailwindColors.includes(parts[0])) {
      return { className: `bg-${color}`, style: {} };
    }

    return {
      className: color.startsWith("bg-") ? color : `bg-${color}`,
      style: {},
    };
  };

  const themeConfig = resolveColor(theme);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startDayOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const prevMonthLastDay = new Date(year, month, 0).getDate();

  const getDateKey = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = startDayOffset - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevMonthLastDay - i);
      days.push({ date: d, currentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, month, i);
      days.push({ date: d, currentMonth: true });
    }
    const remaining = days.length > 35 ? 42 - days.length : 35 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const d = new Date(year, month + 1, i);
      days.push({ date: d, currentMonth: false });
    }
    return days;
  }, [year, month, startDayOffset, daysInMonth, prevMonthLastDay]);

  const goToToday = () => {
    const today = new Date();
    setViewDate(today);
    setSelectedDate(getDateKey(today));
  };

  const handleMonthChange = (val: string) =>
    setViewDate(new Date(year, parseInt(val), 1));
  const adjustYear = (delta: number) =>
    setViewDate(new Date(year + delta, month, 1));

  const mergedStatusColors = useMemo(
    () => ({
      ...DEFAULT_STATUS_COLORS,
      ...statusColors,
    }),
    [statusColors],
  );

  const lanesByDate = useMemo(() => {
    const map: {
      [key: string]: Array<{ event: EventData; pos: string } | null>;
    } = {};
    calendarDays.forEach((day) => (map[getDateKey(day.date)] = []));

    const sortedEvents = [...events].sort((a, b) => {
      if (a.startDate !== b.startDate)
        return a.startDate.localeCompare(b.startDate);
      const durA =
        new Date(a.endDate).getTime() - new Date(a.startDate).getTime();
      const durB =
        new Date(b.endDate).getTime() - new Date(b.startDate).getTime();
      return durB - durA;
    });

    sortedEvents.forEach((event) => {
      const visibleRange: string[] = [];
      let current = new Date(event.startDate);
      const end = new Date(event.endDate);
      while (current <= end) {
        const key = getDateKey(current);
        if (map[key]) visibleRange.push(key);
        current.setDate(current.getDate() + 1);
      }

      if (visibleRange.length === 0) return;

      let laneIndex = 0;
      let foundLane = false;
      while (!foundLane) {
        const isFree = visibleRange.every(
          (dateKey) => !map[dateKey][laneIndex],
        );
        if (isFree) foundLane = true;
        else laneIndex++;
      }

      visibleRange.forEach((dateKey) => {
        while (map[dateKey].length < laneIndex) map[dateKey].push(null);
        let pos = "mid";
        if (event.startDate === event.endDate) pos = "single";
        else if (dateKey === event.startDate) pos = "start";
        else if (dateKey === event.endDate) pos = "end";
        map[dateKey][laneIndex] = { event, pos };
      });
    });
    return map;
  }, [events, calendarDays]);

  const fullMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getStatusColor = (status?: string) => {
    return mergedStatusColors[status || ""] || mergedStatusColors.completed;
  };

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const toggleExpand = (e: React.MouseEvent, dateKey: string) => {
    e.stopPropagation();
    setExpandedCells((prev) =>
      prev.includes(dateKey)
        ? prev.filter((k) => k !== dateKey)
        : [...prev, dateKey],
    );
  };

  return (
    <div
      className={`w-full select-none ${className} ${isDark ? "bg-black text-white" : "bg-white text-gray-900"} transition-colors duration-500 overflow-hidden rounded-2xl`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 px-4 md:px-6 gap-4 py-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Select value={month.toString()} onValueChange={handleMonthChange}>
            <SelectTrigger
              className={`w-full sm:w-[180px] h-11 rounded-xl font-semibold shadow-sm focus:ring-0 ${
                isDark
                  ? "bg-[#1A1C1E] border-[#2A2C2E] text-white"
                  : "bg-white border-[#EEEFF2] text-gray-700"
              }`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              className={`rounded-xl shadow-xl overflow-hidden ${
                isDark
                  ? "bg-[#1A1C1E] border-[#2A2C2E] text-white"
                  : "bg-white border-[#EEEFF2]"
              }`}
            >
              {fullMonths.map((m, idx) => (
                <SelectItem
                  key={m}
                  value={idx.toString()}
                  className="font-medium"
                >
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={goToToday}
            className={`h-11 px-6 rounded-xl font-semibold transition-all active:scale-95 shadow-sm ${
              isDark
                ? "bg-[#1A1C1E] border-[#2A2C2E] text-white hover:bg-[#2A2C2E]"
                : "bg-white border-[#EEEFF2] text-gray-600 hover:bg-gray-50"
            }`}
          >
            Today
          </Button>
        </div>

        <div className="flex items-center gap-4">
          {showThemeToggle && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setLocalMode((prev) => (prev === "light" ? "dark" : "light"))
              }
              className={`h-11 w-11 rounded-xl transition-all ${
                isDark
                  ? "bg-[#1A1C1E] border border-[#2A2C2E] text-white hover:bg-[#2A2C2E]"
                  : "bg-gray-50 border border-[#EEEFF2] text-gray-600 hover:bg-gray-100"
              }`}
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          )}

          <div
            className={`flex items-center gap-3 p-1.5 rounded-2xl border ${
              isDark
                ? "bg-[#1A1C1E] border-[#2A2C2E]"
                : "bg-gray-50/50 border-[#EEEFF2]"
            }`}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => adjustYear(-1)}
              className={`h-8 w-8 rounded-lg transition-all ${
                isDark
                  ? "text-gray-400 hover:bg-black hover:text-white"
                  : "text-gray-400 hover:bg-white hover:text-gray-900 hover:shadow-sm"
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <span className="text-xl font-black tracking-tight min-w-[60px] text-center">
              {year}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => adjustYear(1)}
              className={`h-8 w-8 rounded-lg transition-all ${
                isDark
                  ? "text-gray-400 hover:bg-black hover:text-white"
                  : "text-gray-400 hover:bg-white hover:text-gray-900 hover:shadow-sm"
              }`}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className={`${isDark ? "bg-[#2A2C2E]" : "bg-[#EEEFF2]"} p-[1px]`}>
        <div className="grid grid-cols-7 gap-[1px]">
          {/* Week Day Header */}
          {weekDays.map((day) => (
            <div
              key={day}
              className={`py-4 md:py-6 text-center text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] ${
                isDark
                  ? "bg-black text-gray-500 border-b border-[#1A1C1E]"
                  : "bg-white text-gray-400 border-b border-[#EEEFF2]"
              }`}
            >
              {day}
            </div>
          ))}

          {/* Calendar Grid Days */}
          {calendarDays.map((dayObj, index) => {
            const dateKey = getDateKey(dayObj.date);
            const rawLanes = lanesByDate[dateKey] || [];
            const isToday = getDateKey(new Date()) === dateKey;
            const isSelected = selectedDate === dateKey;
            const isExpanded = expandedCells.includes(dateKey);
            const hasEvents = rawLanes.some((l) => l !== null);

            const visibleLanes = isExpanded ? rawLanes : rawLanes.slice(0, 3);
            const moreCount = rawLanes.length > 3 ? rawLanes.length - 3 : 0;

            return (
              <div
                key={index}
                className={`transition-all relative flex flex-col group ${
                  isExpanded
                    ? "min-h-[260px] z-30 shadow-2xl"
                    : "h-[250px] w-full p-2 md:p-3"
                } ${
                  !dayObj.currentMonth
                    ? isDark
                      ? "bg-black/40 opacity-20"
                      : "bg-gray-50/30 opacity-40"
                    : isDark
                      ? "bg-black"
                      : "bg-white shadow-none"
                } ${isSelected ? "ring-2 ring-inset" : ""} ${isSelected ? (isDark ? "ring-white/20" : "ring-gray-200") : ""} cursor-pointer hover:shadow-inner ${
                  isDark ? "border-[#1A1C1E]" : "border-[#EEEFF2]"
                }`}
                onClick={() => {
                  if (dayObj.currentMonth) {
                    setSelectedDate(dateKey);
                    onCellClick && onCellClick(dateKey);
                  }
                }}
              >
                {/* Mobile Red Dot */}
                {hasEvents && dayObj.currentMonth && (
                  <div className="md:hidden absolute top-2 right-2 z-30">
                    <div className="h-1.5 w-1.5 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
                  </div>
                )}

                <div className="flex justify-start mb-2 relative z-20">
                  <span
                    className={`text-xs md:text-sm font-black flex items-center justify-center transition-all duration-300 h-6 w-6 rounded-md ${
                      isSelected
                        ? isDark
                          ? "bg-white text-black"
                          : "bg-black text-white"
                        : isDark
                          ? dayObj.currentMonth
                            ? "text-white"
                            : "text-gray-700"
                          : "text-gray-900"
                    } ${isToday && !isSelected ? "text-red-500 underline underline-offset-4 decoration-2" : ""}`}
                  >
                    {dayObj.date.getDate()}
                  </span>
                </div>

                <div
                  className={`hidden md:block space-y-1.5 w-full px-0 relative z-10 flex-1 ${isExpanded ? "pb-4" : ""}`}
                >
                  {visibleLanes.map((lane, laneIdx) => {
                    if (!lane)
                      return (
                        <div
                          key={`empty-${laneIdx}`}
                          className="h-[38px] md:h-[44px]"
                        />
                      );

                    const { event, pos } = lane;
                    const statusConfig = getStatusColor(event.status);
                    const isStart = pos === "start" || pos === "single";
                    const isEnd = pos === "end" || pos === "single";
                    const isMid = pos === "mid";

                    const activeType = globalType || event.type;
                    const isBookingOrMeeting =
                      activeType === "booking" || activeType === "meeting";

                    const typeStyle = PREDEFINED_TYPES[activeType || ""] || {
                      boxColor: BOX_COLORS[laneIdx % BOX_COLORS.length],
                      icon: User,
                    };

                    // Theme Logic: Non-booking/meeting use theme color background.
                    const cardBgStyle = isBookingOrMeeting
                      ? isDark
                        ? "bg-[#3A4452]"
                        : "bg-[#3A4452]"
                      : themeConfig.className;

                    const cardStyle = isBookingOrMeeting
                      ? {}
                      : themeConfig.style;

                    return (
                      <div
                        key={`${event.id}-${dateKey}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onEventClick && onEventClick(event);
                        }}
                        className={`h-[38px] md:h-[44px] cursor-pointer relative flex items-center transition-all duration-200 group/item border-y ${
                          isDark ? "border-[#2A2C2E]/20" : "border-white/10"
                        } ${cardBgStyle} ${
                          isStart
                            ? "rounded-l-xl ml-0 border-l"
                            : `-ml-[1px] border-l-0 ${isMid ? "w-[calc(100%+2px)]" : "w-[calc(100%+1px)]"}`
                        } ${
                          isEnd
                            ? "rounded-r-xl mr-0 border-r"
                            : `-mr-[1px] border-r-0 shadow-none ${isMid ? "w-[calc(100%+2px)]" : "w-[calc(100%+1px)]"}`
                        } ${isStart && isEnd ? "rounded-xl" : ""} ${isMid ? "z-[5]" : isStart ? "z-[6]" : "z-[4]"}`}
                        style={cardStyle}
                      >
                        {isStart && (
                          <div
                            className={`h-full aspect-square flex items-center justify-center shrink-0 rounded-l-xl overflow-hidden ${typeStyle.boxColor} shadow-lg shadow-black/20`}
                          >
                            <span className="text-[10px] md:text-sm font-black text-white">
                              {laneIdx + 1}
                            </span>
                          </div>
                        )}

                        <div
                          className={`flex items-center gap-2 px-3 min-w-0 w-full overflow-hidden ${!isStart ? "invisible" : ""}`}
                        >
                          {isStart && isBookingOrMeeting && event.avatar && (
                            <Avatar className="h-6 w-6 shrink-0 ring-2 ring-white/10 ring-offset-2 ring-offset-transparent">
                              <AvatarImage src={event.avatar} />
                              <AvatarFallback className="text-[10px] bg-white/10 text-white font-black">
                                {event.title.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                          )}

                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[10px] md:text-xs font-black truncate tracking-tight text-white uppercase">
                              {event.title}
                            </span>
                            {isBookingOrMeeting && event.status && (
                              <div className="h-1.5 w-1.5 rounded-full shrink-0 animate-pulse bg-emerald-400" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {!isExpanded && moreCount > 0 && (
                    <div className="px-1">
                      <button
                        onClick={(e) => toggleExpand(e, dateKey)}
                        className={`w-full h-10 md:h-12 flex items-center justify-center rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.2em] transition-all shadow-lg ${
                          isDark
                            ? "bg-[#25282b] text-white border border-[#2A2C2E] hover:bg-white hover:text-black"
                            : "bg-gray-900 text-white hover:bg-black shadow-gray-200"
                        }`}
                      >
                        +{moreCount} More
                      </button>
                    </div>
                  )}
                  {isExpanded && (
                    <button
                      onClick={(e) => toggleExpand(e, dateKey)}
                      className={`w-full mt-4 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${
                        isDark
                          ? "text-gray-500 hover:text-white"
                          : "text-gray-400 hover:text-gray-900"
                      }`}
                    >
                      Collapse
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
