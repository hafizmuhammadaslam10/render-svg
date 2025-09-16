import React from "react";

const DailyTimeline = ({
  events,
  totalHours = 24,
  svgWidth = 1000,
  svgHeight = 100,
}) => {
  const timelineStart = new Date("2025-09-14T22:00:00Z").getTime();
  const totalDuration = totalHours * 60 * 60 * 1000;
  const scale = svgWidth / totalDuration;

  let currentX = 0;

  return (
    <svg
      width="100%"
      height={svgHeight}
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
    >
      <rect x="0" y="20" width={svgWidth} height="60" fill="#f0f0f0" />

      {events.map((event, index) => {
        const start = new Date(event.start).getTime();
        const end = new Date(event.end).getTime();
        const duration = end - start;
        const barWidth = duration * scale;
        const xPosition = (start - timelineStart) * scale;

        currentX = xPosition + barWidth;

        // This is a simplified color logic; a more robust solution would use a color map.
        const color = event.name.toLowerCase().includes("sleep")
          ? "#4B0082"
          : event.name.toLowerCase().includes("commute")
          ? "#FFD700"
          : "#008000";
        const textColor = event.name.toLowerCase().includes("commute")
          ? "black"
          : "white";

        return (
          <g key={index}>
            <rect
              x={xPosition}
              y="20"
              width={barWidth}
              height="60"
              fill={color}
              rx="5"
              ry="5"
            />
            <text
              x={xPosition + barWidth / 2}
              y="55"
              font-size="14"
              fill={textColor}
              text-anchor="middle"
            >
              {event.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// Example usage in another component:
const App = () => {
  const schedule = [
    {
      name: "Sleep",
      start: "2025-09-14T22:00:00Z",
      end: "2025-09-15T07:30:00Z",
    },
    {
      name: "Commute",
      start: "2025-09-15T07:30:00Z",
      end: "2025-09-15T08:30:00Z",
    },
    {
      name: "Work",
      start: "2025-09-15T08:30:00Z",
      end: "2025-09-15T21:00:00Z",
    },
    {
      name: "Sleep",
      start: "2025-09-15T21:00:00Z",
      end: "2025-09-15T22:00:00Z",
    },
  ];

  return <DailyTimeline events={schedule} />;
};

export default App;
