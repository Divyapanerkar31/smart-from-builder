import {
  useReducer,
  useLayoutEffect,
  useRef,
  useState,
  useEffect
} from "react";

/* ============================
   Reducer: Form Engine
   ============================ */

const initialState = {
  fields: [
    { id: 1, label: "Project Title", value: "" },
    { id: 2, label: "Project Description", value: "" }
  ]
};

function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE":
      return {
        fields: state.fields.map(f =>
          f.id === action.id
            ? { ...f, value: action.value }
            : f
        )
      };

    case "ADD":
      return {
        fields: [
          ...state.fields,
          {
            id: Date.now(),
            label: "New Field",
            value: ""
          }
        ]
      };

    case "SET_FIELDS":
      return {
        fields: action.payload
      };

    default:
      return state;
  }
}

/* ============================
   Auto Resize Field
   ============================ */

function AutoField({ field, dispatch }) {
  const ref = useRef(null);
  const [height, setHeight] = useState(44);

  
  useLayoutEffect(() => {
    if (ref.current) {
      ref.current.style.height = "auto";
      setHeight(ref.current.scrollHeight);
    }
  }, [field.value]);

  return (
    <div className="field">
      <label>{field.label}</label>
      <textarea
        ref={ref}
        style={{ height }}
        value={field.value}
        placeholder="Type here..."
        onChange={e =>
          dispatch({
            type: "UPDATE",
            id: field.id,
            value: e.target.value
          })
        }
      />
    </div>
  );
}

/* ============================
   App
   ============================ */

export default function App() {
  const [state, dispatch] = useReducer(
    formReducer,
    initialState
  );

  // Load saved data on mount
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("formData") || "[]");
    if (savedData.length > 0) {
      dispatch({ type: "SET_FIELDS", payload: savedData });
    }
  }, []);

  // Save handler
  const handleSave = () => {
    localStorage.setItem("formData", JSON.stringify(state.fields));
    alert("Form data saved!");
  };

  return (
    <div className="app">
      {/* CSS + animation */}
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }

        .app {
          min-height: 100vh;
          background: #f8fafc;
          padding: 50px 20px;
          font-family: "Inter", Arial, sans-serif;
          color: #0f172a;
          display: flex;
          justify-content: center;
        }

        .container {
          width: 100%;
          max-width: 640px;
        }

        h1 {
          font-size: 28px;
          margin-bottom: 6px;
        }

        .subtitle {
          font-size: 14px;
          color: #64748b;
          margin-bottom: 30px;
        }

        .form {
          background: white;
          padding: 28px;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          animation: fadeIn 0.5s ease;
        }

        .field {
          margin-bottom: 22px;
          animation: slideUp 0.35s ease;
        }

        label {
          display: block;
          font-size: 13px;
          margin-bottom: 6px;
          color: #475569;
        }

        textarea {
          width: 100%;
          resize: none;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #e2e8f0;
          font-size: 14px;
          line-height: 1.4;
          transition: 
            height 0.25s ease,
            border-color 0.2s ease,
            box-shadow 0.2s ease;
          background: #ffffff;
        }

        textarea:focus {
          outline: none;
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
        }

        .btn-group {
          display: flex;
          gap: 12px;
          margin-top: 10px;
        }

        button {
          background: #6366f1;
          color: white;
          border: none;
          padding: 10px 16px;
          border-radius: 10px;
          font-size: 14px;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        button:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 14px rgba(99,102,241,0.35);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="container">
        <h1>Smart Form Builder</h1>
       

        <div className="form">
          {state.fields.map(field => (
            <AutoField
              key={field.id}
              field={field}
              dispatch={dispatch}
            />
          ))}

          <div className="btn-group">
            <button onClick={() => dispatch({ type: "ADD" })}>
              + Add Field
            </button>
            <button onClick={handleSave}>
              Save Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
