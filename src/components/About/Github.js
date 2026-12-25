import React from "react";
import GitHubCalendar from "react-github-calendar";

function Github() {
  return (
    <div className="github-card">
      <GitHubCalendar
        username="Karim-Ehab-AI"
        blockSize={16}
        blockMargin={5}
        fontSize={13}
        theme={{
          level0: "#1c202c",
          level1: "#3b2850",
          level2: "#613d87",
          level3: "#8d5bc2",
          level4: "#b97ce8",
        }}
        style={{ color: "#a3a9b8" }}
      />
    </div>
  );
}

export default Github;
