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
    type?: "meeting" | "booking" | "concert" | "party" | "food" | "private" | "show" | string;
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
export declare const EventCalendar: ({ events, initialDate, className, theme, type: globalType, mode, showThemeToggle, statusColors, onEventClick, onCellClick, }: EventCalendarProps) => import("react/jsx-runtime").JSX.Element;
