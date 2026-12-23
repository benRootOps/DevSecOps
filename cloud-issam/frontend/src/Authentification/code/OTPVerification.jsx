import React, { useState, useRef, useEffect, useContext } from "react";
import { RegisterContext } from "../../CONTEXT/context inscription/registerContext";
import { sendOtpEmail } from "../../utils/sendOtpEmail"; // ajuste le chemin selon ton arborescence
import {
  Cloud,
  GraduationCap,
  Sparkles,
  Mail,
  Shield,
  Clock,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import { useLocation, useNavigate, Link } from "react-router-dom";

const colors = {
  yellow: "#FDB913",
  blue: "#1E40AF",
  gray: "#F3F4F6",
};

// Composant Logo animé
function AnimatedLogo() {
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      <div className="relative">
        <Cloud className="w-10 h-10 text-blue-600 animate-pulse" />
        <Sparkles className="w-5 h-5 text-yellow-500 absolute -top-1 -right-1 animate-bounce" />
      </div>
      <div className="relative">
        <h1
          className="text-4xl font-extrabold tracking-tight"
          style={{
            background: `linear-gradient(135deg, ${colors.blue} 0%, ${colors.yellow} 50%, ${colors.blue} 100%)`,
            backgroundSize: "200% 200%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            animation: "gradient 3s ease infinite",
          }}
        >
          CLOUD ISSAM
        </h1>
      </div>
      <GraduationCap className="w-10 h-10 text-yellow-500 animate-pulse" />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}

// Composant Timer
function CountdownTimer({ onExpire }) {
  const seconds = 10 * 60;
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    if (timeLeft <= 0) {
      onExpire();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onExpire]);

  const percentage = (timeLeft / seconds) * 100;
  const isLowTime = timeLeft <= 20;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="#E5E7EB"
            strokeWidth="4"
            fill="none"
          />
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke={isLowTime ? "#EF4444" : colors.blue}
            strokeWidth="4"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 36}`}
            strokeDashoffset={`${2 * Math.PI * 36 * (1 - percentage / 100)}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`text-xl font-bold ${
              isLowTime ? "text-red-500 animate-pulse" : ""
            }`}
            style={{ color: !isLowTime ? colors.blue : undefined }}
          >
            {timeLeft}s
          </span>
        </div>
      </div>
      <p
        className={`text-sm mt-2 ${
          isLowTime ? "text-red-500 font-semibold" : "text-gray-600"
        }`}
      >
        {isLowTime ? "⚠️ Code expire bientôt !" : "Temps restant"}
      </p>
    </div>
  );
}

export default function OTPVerification() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isExpired, setIsExpired] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [devOtpCode, setDevOtpCode] = useState("");
  const [success, setSuccess] = useState(false);
  const inputRefs = useRef([]);
  const { resetForm } = useContext(RegisterContext);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("📍 Location state:", location.state);

    if (location.state?.email) {
      setEmail(location.state.email);
      setDevOtpCode(location.state.otpCode || "");
      console.log("Email configuré:", location.state.email);

      //  Toujours affiché, peu importe la connexion internet
      console.log(
        `%c CODE OTP: ${location.state.otpCode}`,
        "color:#1E40AF; font-weight:bold; font-size:14px;"
      );
    } else {
      console.error(" Pas d'email dans location.state");
      setError(
        "Données de session manquantes. Veuillez recommencer l'inscription.",
      );

      setTimeout(() => {
        navigate("/register");
      }, 3000);
    }
  }, [location.state, navigate]);

  // Focus sur le premier input au montage
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index, value) => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);

    if (/^\d+$/.test(pastedData)) {
      const newOtp = pastedData.split("");
      while (newOtp.length < 6) newOtp.push("");
      setOtp(newOtp);

      const lastFilledIndex = Math.min(pastedData.length - 1, 5);
      inputRefs.current[lastFilledIndex]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      setError("Veuillez entrer les 6 chiffres");
      return;
    }

    if (isExpired) {
      setError("Le code a expiré. Veuillez demander un nouveau code.");
      return;
    }

    setIsVerifying(true);
    setError("");

    try {
      const response = await fetch("/api/otp/verify/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otpCode }),
      });

      const data = await response.json();
      console.log("Réponse API:", data);

      if (response.ok || response.status === 200) {
        setSuccess(true);

        setTimeout(() => {
          resetForm();
          navigate("/");
        }, 2000);
      } else {
        setError(data.message || "Code incorrect. Veuillez réessayer.");
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    } catch (err) {
      setError("Erreur de vérification. Veuillez réessayer.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendCode = async () => {
    setIsExpired(false);
    setOtp(["", "", "", "", "", ""]);
    setError("");
    inputRefs.current[0]?.focus();

    try {
      console.log(" Renvoi du code à:", email);

      const response = await fetch("/api/otp/request/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setDevOtpCode(data.code);

        // Toujours affiché, peu importe la connexion internet
        console.log(
          `%c NOUVEAU CODE OTP: ${data.code} `,
          "color:#1E40AF; font-weight:bold; font-size:14px;"
        );

        // Envoi réel via EmailJS — best-effort, ne bloque jamais le flux
        try {
          const emailResult = await sendOtpEmail(email,"",data.code);
          if (!emailResult.success) {
            console.warn("Envoi EmailJS échoué, code affiché en console uniquement.");
          }
        } catch (emailErr) {
          console.warn("EmailJS indisponible, code affiché en console:", emailErr);
        }
      } else {
        setError("Erreur lors de l'envoi du code");
      }
    } catch (err) {
      console.error(" Erreur resend:", err);
      setError("Erreur lors de l'envoi du code");
    }
  };

  return (
    <div
      className="min-h-screen py-8 px-4 relative overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: colors.gray }}
    >
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{ background: colors.yellow }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{ background: colors.blue, animationDelay: "1s" }}
      />

      <div className="max-w-lg w-full relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          <div className="text-center mb-6">
            <AnimatedLogo />
          </div>

          <div className="flex justify-center mb-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center shadow-xl"
              style={{
                background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
              }}
            >
              {success ? (
                <CheckCircle2 className="w-10 h-10 text-white animate-bounce" />
              ) : (
                <Shield className="w-10 h-10 text-white" />
              )}
            </div>
          </div>

          <div className="text-center mb-6">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: colors.blue }}
            >
              {success ? "Vérification réussie !" : "Vérification de sécurité"}
            </h2>
            <p className="text-gray-600 text-sm">
              {success
                ? "Votre identité a été confirmée avec succès"
                : `Un code à 6 chiffres a été envoyé à ${email}`}
            </p>
          </div>

          {!success ? (
            <>
              <div className="flex justify-center mb-6">
                <CountdownTimer
                  seconds={600}
                  onExpire={() => setIsExpired(true)}
                />
              </div>

              <div
                className="p-4 rounded-lg border-l-4 mb-6"
                style={{
                  backgroundColor: "#EFF6FF",
                  borderColor: colors.blue,
                }}
              >
                <div className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 mt-0.5"
                    style={{ color: colors.blue }}
                  />
                  <div className="text-sm">
                    <p
                      className="font-semibold mb-1"
                      style={{ color: colors.blue }}
                    >
                      Vérifiez votre boîte email
                    </p>
                    <p className="text-gray-700">
                      Le code est valide pendant <strong>10 minute</strong>. Si
                      vous ne l'avez pas reçu, vérifiez vos spams.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center gap-3 mb-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    disabled={isExpired || isVerifying}
                    className={`w-14 h-14 text-center text-2xl font-bold border-2 rounded-lg focus:outline-none transition-all ${
                      isExpired
                        ? "bg-gray-100 border-gray-300 cursor-not-allowed"
                        : "focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    }`}
                    style={{
                      borderColor: digit ? colors.blue : "#E5E7EB",
                    }}
                  />
                ))}
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 rounded text-sm">
                  ⚠️ {error}
                </div>
              )}

              {isExpired && (
                <div className="mb-4 p-3 bg-yellow-50 border-l-4 border-yellow-500 text-yellow-700 rounded text-sm">
                  <Clock className="inline w-4 h-4 mr-2" />
                  Le code a expiré. Veuillez demander un nouveau code.
                </div>
              )}

              <div className="space-y-3">
                {!isExpired ? (
                  <button
                    onClick={handleVerify}
                    disabled={isVerifying || otp.join("").length !== 6}
                    className="w-full py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`,
                    }}
                  >
                    {isVerifying ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="animate-spin">⏳</span>
                        Vérification...
                      </span>
                    ) : (
                      "Vérifier le code"
                    )}
                  </button>
                ) : (
                  <button
                    onClick={handleResendCode}
                    className="w-full py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2"
                    style={{
                      background: `linear-gradient(135deg, ${colors.yellow}, ${colors.blue})`,
                    }}
                  >
                    <RefreshCw className="w-5 h-5" />
                    Renvoyer un nouveau code
                  </button>
                )}

                <button
                  onClick={handleResendCode}
                  disabled={isVerifying}
                  className="w-full py-3 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    borderColor: colors.blue,
                    color: colors.blue,
                  }}
                >
                  Je n'ai pas reçu le code
                </button>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-2 font-semibold">
                  💡 Conseils :
                </p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Le code est valide pendant 1 minute uniquement</li>
                  <li>• Vérifiez votre dossier spam/courrier indésirable</li>
                  <li>• Vous pouvez coller le code directement</li>
                </ul>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div
                className="p-6 rounded-lg mb-4"
                style={{ backgroundColor: "#ECFDF5" }}
              >
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-500 animate-bounce" />
                <p className="text-green-700 font-semibold mb-2">
                  Vérification confirmée !
                </p>
                <p className="text-sm text-gray-600">Redirection en cours...</p>
              </div>
            </div>
          )}

          <div className="mt-6 pt-6 border-t text-center text-xs text-gray-500">
            <p className="flex items-center justify-center gap-2">
              <Cloud className="w-3 h-3" />© 2026 CLOUD ISSAM
            </p>
            <p className="mt-1">🔒 Connexion sécurisée</p>
          </div>
        </div>
      </div>
    </div>
  );
}