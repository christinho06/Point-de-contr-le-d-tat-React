import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Button, Card, Badge, Container } from "react-bootstrap";

class App extends Component {

  // ── STATE ──────────────────────────────────────────────────
  state = {
    person: {
      fullName:   "Ondziel Christinho",
      bio:        "Développeur web passionné, en formation chez GoMyCode. J'aime créer des interfaces modernes avec React et explorer les nouvelles technologies du web.",
      imgSrc:     "https://api.dicebear.com/7.x/thumbs/svg?seed=Ondziel&backgroundColor=312e81&scale=90",
      profession: "Développeur Front-End",
    },
    shows:       false,
    elapsedTime: 0,
  };

  // ── CYCLE DE VIE ───────────────────────────────────────────

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prev) => ({ elapsedTime: prev.elapsedTime + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  // ── MÉTHODES ───────────────────────────────────────────────

  toggleProfile = () => {
    this.setState((prev) => ({ shows: !prev.shows }));
  };

  formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  // ── RENDU ──────────────────────────────────────────────────

  render() {
    const { person, shows, elapsedTime } = this.state;

    const styles = {
      app: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', sans-serif",
      },
      title: {
        color: "#e0e7ff",
        fontSize: "2rem",
        fontWeight: "800",
        marginBottom: "8px",
        textAlign: "center",
      },
      timer: {
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "50px",
        padding: "8px 20px",
        color: "#818cf8",
        fontSize: "0.95rem",
        marginBottom: "32px",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
      },
      card: {
        width: "100%",
        maxWidth: "420px",
        background: "#1e1e2e",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "20px",
        overflow: "hidden",
        color: "#fff",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        animation: "fadeIn 0.4s ease",
      },
      imgWrapper: {
        background: "linear-gradient(160deg, #312e81, #4f46e5)",
        display: "flex",
        justifyContent: "center",
        padding: "32px",
      },
      avatar: {
        width: "120px",
        height: "120px",
        borderRadius: "50%",
        border: "4px solid #6366f1",
        boxShadow: "0 0 30px rgba(99,102,241,0.5)",
      },
      name: {
        fontSize: "1.4rem",
        fontWeight: "800",
        color: "#e0e7ff",
        marginBottom: "4px",
      },
      profession: {
        color: "#818cf8",
        fontWeight: "600",
        fontSize: "0.95rem",
        marginBottom: "16px",
      },
      bio: {
        color: "#94a3b8",
        fontSize: "0.9rem",
        lineHeight: "1.8",
      },
      btn: {
        marginTop: "24px",
        borderRadius: "50px",
        padding: "10px 32px",
        fontWeight: "600",
        fontSize: "1rem",
        transition: "all 0.2s",
      },
    };

    return (
      <div style={styles.app}>

        {/* ── TITRE ── */}
        <h1 style={styles.title}>Composant de Classe React</h1>

        {/* ── MINUTEUR (lifecycle) ── */}
        <div style={styles.timer}>
          <span>⏱</span>
          <span>
            Temps depuis le montage : <strong>{this.formatTime(elapsedTime)}</strong>
          </span>
        </div>

        {/* ── BOUTON AFFICHER / MASQUER ── */}
        <Button
          variant={shows ? "outline-light" : "primary"}
          style={styles.btn}
          onClick={this.toggleProfile}
        >
          {shows ? "🙈 Masquer le profil" : "👤 Afficher le profil"}
        </Button>

        {/* ── PROFIL (conditionnel) ── */}
        {shows && (
          <Container className="mt-4 px-0">
            <Card style={styles.card}>

              <div style={styles.imgWrapper}>
                <img
                  src={person.imgSrc}
                  alt={person.fullName}
                  style={styles.avatar}
                />
              </div>

              <Card.Body style={{ padding: "28px" }}>
                <div style={styles.name}>{person.fullName}</div>
                <div style={styles.profession}>
                  <Badge bg="primary" style={{ fontWeight: "500", fontSize: "0.8rem" }}>
                    {person.profession}
                  </Badge>
                </div>
                <p style={styles.bio}>{person.bio}</p>
              </Card.Body>

            </Card>
          </Container>
        )}

      </div>
    );
  }
}

export default App;
