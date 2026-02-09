import { useState } from "react";

const GithubSearch = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!username) return;

    setError("");
    setUser(null);
    setRepos([]);

    try {
      const userRes = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (userRes.status === 404) {
        throw new Error("User not found");
      }

      const userData = await userRes.json();
      setUser(userData);

      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
      );

      const repoData = await repoRes.json();
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>GitHub Search</h1>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {user && (
        <div style={{ marginTop: "20px", background: "#1f2933", color: "#fff", padding: "20px" }}>
          <img style={{borderRadius: 50}} src={user.avatar_url} alt="avatar" width="80" />
          <h2>{user.login}</h2>
          <p>{user.bio || "No bio available"}</p>
          <p>Followers: {user.followers}</p>

          <h3>Latest Repositories</h3>
          {repos.map((repo) => (
            <div key={repo.id} style={{ background: "#111827", margin: "8px 0", padding: "8px" }}>
              {repo.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GithubSearch;
