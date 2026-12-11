"use client";
import { useState } from "react";
import { Icon, Tag } from "../../shared";

export function Board({ mode = 0 }: { mode?: number }) {
  const [done, setDone] = useState<string[]>([]);
  const tasks = [
    ["Design", "Refine the onboarding flow", "Mia", "purple"],
    ["Engineering", "Build the workspace settings", "Leo", "blue"],
    ["Research", "Talk to our first customers", "Alex", "green"],
    ["Product", "Prepare the launch checklist", "Sam", "orange"],
  ];
  return (
    <div className="la-board">
      <aside>
        <strong>
          <span>◒</span> orbit
        </strong>
        <p>Your workspace</p>
        <span>
          <Icon name="grid" size={15} />
          Overview
        </span>
        <span>
          <Icon name="chart" size={15} />
          Roadmap
        </span>
        <span>
          <Icon name="users" size={15} />
          Team
        </span>
        <div className="la-board-project">
          <small>Projects</small>
          <span className="selected">● Website launch</span>
          <span>● Mobile experience</span>
          <span>● Customer insights</span>
        </div>
      </aside>
      <div className="la-board-main">
        <div className="la-board-top">
          <span>Projects / Website launch</span>
          <span>AM &nbsp; LS &nbsp; +2</span>
        </div>
        <div className="la-board-title">
          <div>
            <p>Make something people love.</p>
            <h3>
              {
                [
                  "Website launch",
                  "Your focus for today",
                  "Team conversations",
                ][mode]
              }
            </h3>
          </div>
          <Tag>In progress</Tag>
        </div>
        <div className="la-board-tabs">
          <span>Overview</span>
          <span>Board</span>
          <span>Timeline</span>
          <span>Files</span>
        </div>
        <div className="la-board-stats">
          <div>
            <small>Project health</small>
            <strong>
              On track <Icon name="check" size={15} />
            </strong>
          </div>
          <div>
            <small>Tasks completed</small>
            <strong>
              {12 + done.length} <em>/ 24</em>
            </strong>
          </div>
          <div>
            <small>Time to launch</small>
            <strong>14 days</strong>
          </div>
        </div>
        <h4>
          {mode === 1
            ? "Your priorities"
            : mode === 2
              ? "Work worth talking about"
              : "This week’s priorities"}
        </h4>
        <div className="la-tasks">
          {tasks.map(([tag, name, person, color]) => (
            <button
              className={`la-task ${done.includes(name) ? "done" : ""}`}
              key={name}
              onClick={() =>
                setDone((old) =>
                  old.includes(name)
                    ? old.filter((x) => x !== name)
                    : [...old, name],
                )
              }
              aria-pressed={done.includes(name)}
            >
              <span className="la-checkbox">
                {done.includes(name) && <Icon name="check" size={12} />}
              </span>
              <span>
                {name}
                <small>{tag}</small>
              </span>
              <span className={`la-person ${color}`}>{person[0]}</span>
              <span className="la-due">Tomorrow</span>
            </button>
          ))}
        </div>
        <div className="la-board-bottom">
          <span>Everything has a place.</span>
          <span>And a little room to grow.</span>
        </div>
      </div>
    </div>
  );
}
