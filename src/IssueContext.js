import { createContext, useState } from "react";

export const IssueContext = createContext();

export function IssueProvider({ children }) {

  const [issues, setIssues] = useState([]);

  const addIssue = (issue) => {
    setIssues([...issues, issue]);
  };

  return (
    <IssueContext.Provider value={{ issues, addIssue }}>
      {children}
    </IssueContext.Provider>
  );

}
