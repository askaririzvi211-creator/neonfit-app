import { useState, useMemo } from "react";
import "./App.css";

export default function App() {
const exercises = [
  {
    id: 1,
    name: "Bench Press",
    muscle: "Chest",
    level: "Strength",
    desc: "Core compound lift for chest development.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200",
    steps: ["Lie on bench", "Grip bar", "Lower to chest", "Press up"]
  },
  {
    id: 2,
    name: "Incline Dumbbell Press",
    muscle: "Chest",
    level: "Hypertrophy",
    desc: "Targets upper chest.",
    image: "https://images.unsplash.com/photo-1599058917765-2fce8f1b8c3c?q=80&w=1200",
    steps: ["Set incline bench", "Hold dumbbells", "Press upward", "Control down"]
  },
  {
    id: 3,
    name: "Push Ups",
    muscle: "Chest",
    level: "Beginner",
    desc: "Bodyweight chest builder.",
    image: "https://images.unsplash.com/photo-1598971639058-5c7b0b1c5b0a?q=80&w=1200",
    steps: ["Hands shoulder width", "Lower body", "Push up", "Repeat"]
  },

  {
    id: 4,
    name: "Pull Ups",
    muscle: "Back",
    level: "Advanced",
    desc: "Upper back strength builder.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200",
    steps: ["Hang fully", "Pull chest up", "Lower slowly"]
  },
  {
    id: 5,
    name: "Lat Pulldown",
    muscle: "Back",
    level: "Beginner",
    desc: "Machine-based back exercise.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200",
    steps: ["Sit down", "Grip bar", "Pull to chest", "Release slowly"]
  },
  {
    id: 6,
    name: "Barbell Row",
    muscle: "Back",
    level: "Strength",
    desc: "Thickens mid-back.",
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1200",
    steps: ["Bend forward", "Grip bar", "Pull to waist", "Lower controlled"]
  },

  {
    id: 7,
    name: "Squat",
    muscle: "Legs",
    level: "Strength",
    desc: "King of lower body lifts.",
    image: "https://images.unsplash.com/photo-1598971639058-5c7b0b1c5b0a?q=80&w=1200",
    steps: ["Feet shoulder width", "Lower hips", "Keep chest up", "Stand"]
  },
  {
    id: 8,
    name: "Lunges",
    muscle: "Legs",
    level: "Beginner",
    desc: "Unilateral leg strength.",
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1200",
    steps: ["Step forward", "Lower body", "Push back", "Switch legs"]
  },
  {
    id: 9,
    name: "Deadlift",
    muscle: "Full Body",
    level: "Advanced",
    desc: "Total strength movement.",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1200",
    steps: ["Grip bar", "Lift with hips", "Stand tall", "Lower slowly"]
  },

  {
    id: 10,
    name: "Shoulder Press",
    muscle: "Shoulders",
    level: "Strength",
    desc: "Builds shoulder power.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200",
    steps: ["Hold dumbbells", "Press overhead", "Lockout", "Lower"]
  },
  {
    id: 11,
    name: "Lateral Raises",
    muscle: "Shoulders",
    level: "Hypertrophy",
    desc: "Side deltoid development.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200",
    steps: ["Lift arms sideways", "Control motion", "Lower slowly"]
  },

  {
    id: 12,
    name: "Bicep Curl",
    muscle: "Arms",
    level: "Beginner",
    desc: "Arm isolation exercise.",
    image: "https://images.unsplash.com/photo-1598971639058-5c7b0b1c5b0a?q=80&w=1200",
    steps: ["Hold dumbbells", "Curl up", "Squeeze biceps", "Lower"]
  },
  {
    id: 13,
    name: "Tricep Dips",
    muscle: "Arms",
    level: "Intermediate",
    desc: "Bodyweight triceps builder.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200",
    steps: ["Place hands behind", "Lower body", "Push up"]
  },

  {
    id: 14,
    name: "Plank",
    muscle: "Core",
    level: "Beginner",
    desc: "Core stability builder.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200",
    steps: ["Elbows down", "Straight body", "Hold position"]
  },
  {
    id: 15,
    name: "Crunches",
    muscle: "Core",
    level: "Beginner",
    desc: "Abdominal isolation.",
    image: "https://images.unsplash.com/photo-1571019613914-85f342c2b5f1?q=80&w=1200",
    steps: ["Lie down", "Lift torso", "Contract abs", "Lower"]
  },

  {
    id: 16,
    name: "Mountain Climbers",
    muscle: "Full Body",
    level: "Cardio",
    desc: "Explosive fat-burning movement.",
    image: "https://images.unsplash.com/photo-1594737625785-c59d4b6f4b0b?q=80&w=1200",
    steps: ["Get plank position", "Drive knees fast", "Keep core tight"]
  },
  {
    id: 17,
    name: "Burpees",
    muscle: "Full Body",
    level: "Advanced",
    desc: "High intensity conditioning.",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1200",
    steps: ["Squat", "Jump back", "Push up", "Explosive jump"]
  },

  {
    id: 18,
    name: "Leg Press",
    muscle: "Legs",
    level: "Beginner",
    desc: "Machine leg builder.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200",
    steps: ["Sit on machine", "Push platform", "Control down"]
  },

  {
    id: 19,
    name: "Calf Raises",
    muscle: "Legs",
    level: "Beginner",
    desc: "Calf muscle isolation.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200",
    steps: ["Stand tall", "Raise heels", "Squeeze calves", "Lower"]
  },

  {
    id: 20,
    name: "Hanging Leg Raise",
    muscle: "Core",
    level: "Advanced",
    desc: "Lower abs strength builder.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200",
    steps: ["Hang from bar", "Lift legs", "Control down"]
  }
];

  const [selected, setSelected] = useState(exercises[0]);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return exercises.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <h1 className="logo">NEON FIT PRO</h1>

        <input
          className="search"
          placeholder="Search exercises..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </nav>

      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h3>Exercises</h3>

          {filtered.map((ex) => (
            <div
              key={ex.id}
              className={`item ${selected.id === ex.id ? "active" : ""}`}
              onClick={() => setSelected(ex)}
            >
              <div className="item-title">{ex.name}</div>
              <div className="item-sub">{ex.muscle}</div>
            </div>
          ))}
        </aside>

        {/* MAIN CONTENT */}
        <main className="main">
          {/* HERO */}
          <div className="hero">
            <img src={selected.image} />
            <div className="overlay"></div>

            <div className="hero-text">
              <h2>{selected.name}</h2>
              <p>{selected.desc}</p>

              <span className="badge">{selected.level}</span>
            </div>
          </div>

          {/* DETAILS */}
          <div className="content">
            <h3>Execution Steps</h3>

            {selected.steps.map((step, i) => (
              <div key={i} className="step">
                <span>{i + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}