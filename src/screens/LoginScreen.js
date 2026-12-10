
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { useAuth } from "../context/AuthContext";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const { login } = useAuth();
  const { width } = useWindowDimensions();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isDesktop = width >= 760;

  const [request, response, promptAsync] =
    Google.useIdTokenAuthRequest({
      webClientId:
        "458809241484-j6nev3njgbc5gberi1n38obcq4m96ga8.apps.googleusercontent.com",
    });

  useEffect(() => {
    const handleResponse = async () => {
      if (response?.type === "success") {
        const idToken =
          response.authentication?.idToken ||
          response.params?.id_token;

        if (!idToken) {
          setError("Google authentication token was not received.");
          setLoading(false);
          return;
        }

        try {
          setLoading(true);
          setError("");
          await login(idToken);
        } catch (err) {
          setError(
            err.message ||
            "Access restricted. Please login using your official domain email."
          );
        } finally {
          setLoading(false);
        }
      } else if (response?.type === "error") {
        setError("Google sign-in failed. Please try again.");
        setLoading(false);
      } else if (response?.type === "dismiss" ||
                 response?.type === "cancel") {
        setLoading(false);
      }
    };

    handleResponse();
  }, [response]);

  const handleGoogleLogin = async () => {
    try {
      setError("");
      setLoading(true);
      await promptAsync();
    } catch (err) {
      setError("Unable to start Google sign-in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[
          styles.mainContainer,
          isDesktop && styles.desktopContainer,
        ]}>

          {/* Brand Section */}
          <View style={[
            styles.brandSection,
            isDesktop && styles.desktopBrand,
          ]}>
            <View style={styles.decorCircleOne} />
            <View style={styles.decorCircleTwo} />

            <View style={styles.brandContent}>
              <View style={styles.logoBox}>
                <Text style={styles.logoText}>HB+</Text>
              </View>

              <Text style={styles.brandTitle}>
                Welcome to{"\n"}
                <Text style={styles.brandHighlight}>HBPlus.</Text>
              </Text>

              <Text style={styles.brandDescription}>
                Your secure workspace starts here.
                Access your organization portal with
                your official Google account.
              </Text>

              <View style={styles.brandDivider} />

              <Text style={styles.brandFooter}>
                SECURE  •  SIMPLE  •  SMART
              </Text>
            </View>
          </View>

          {/* Login Section */}
          <View style={styles.loginSection}>
            <View style={styles.loginCard}>

              <View style={styles.cardIcon}>
                <Text style={styles.cardIconText}>↗</Text>
              </View>

              <Text style={styles.welcomeTitle}>
                Welcome Back!
              </Text>

              <Text style={styles.loginSubtitle}>
                Sign in to continue to your account.
              </Text>

              <View style={styles.domainBox}>
                <Text style={styles.domainLabel}>
                  AUTHORIZED ORGANIZATION
                </Text>
                <Text style={styles.domainValue}>
                  @hbplus.fit
                </Text>
              </View>

              {!!error && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}

              <TouchableOpacity
                style={[
                  styles.googleButton,
                  (!request || loading) && styles.disabledButton,
                ]}
                onPress={handleGoogleLogin}
                disabled={!request || loading}
                activeOpacity={0.85}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text style={styles.googleIcon}>G</Text>
                    <Text style={styles.googleButtonText}>
                      Continue with Google
                    </Text>
                  </>
                )}
              </TouchableOpacity>

              <Text style={styles.restrictionText}>
                Access is restricted to authorized
                HBPlus organization accounts only.
              </Text>

              <View style={styles.cardDivider} />

              <View style={styles.securityRow}>
                <Text style={styles.securityIcon}>✓</Text>
                <Text style={styles.securityText}>
                  Secure Google Authentication
                </Text>
              </View>

              <View style={styles.securityRow}>
                <Text style={styles.securityIcon}>✓</Text>
                <Text style={styles.securityText}>
                  Official Domain Verification
                </Text>
              </View>
            </View>

            <Text style={styles.copyright}>
              © 2026 HBPlus. All rights reserved.
            </Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F1F5FB",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },

  mainContainer: {
    flexGrow: 1,
    backgroundColor: "#F1F5FB",
  },

  desktopContainer: {
    flexDirection: "row",
    minHeight: "100vh",
  },

  brandSection: {
    backgroundColor: "#102C59",
    paddingHorizontal: 30,
    paddingVertical: 45,
    minHeight: 300,
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },

  desktopBrand: {
    flex: 1,
    minHeight: 650,
    paddingHorizontal: 65,
  },

  decorCircleOne: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#24569A",
    opacity: 0.35,
    right: -90,
    top: -90,
  },

  decorCircleTwo: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#3976C7",
    opacity: 0.18,
    bottom: -100,
    left: -70,
  },

  brandContent: {
    zIndex: 1,
    maxWidth: 480,
  },

  logoBox: {
    backgroundColor: "#FFFFFF",
    width: 75,
    height: 65,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 35,
  },

  logoText: {
    color: "#1D5FD0",
    fontSize: 25,
    fontWeight: "900",
  },

  brandTitle: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "800",
    lineHeight: 47,
  },

  brandHighlight: {
    color: "#70B6FF",
  },

  brandDescription: {
    color: "#D4E3F8",
    fontSize: 15,
    lineHeight: 25,
    marginTop: 20,
    maxWidth: 390,
  },

  brandDivider: {
    width: 55,
    height: 4,
    backgroundColor: "#60A5FA",
    borderRadius: 5,
    marginTop: 35,
    marginBottom: 18,
  },

  brandFooter: {
    color: "#AFC7E9",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },

  loginSection: {
    flex: 1,
    paddingHorizontal: 22,
    paddingVertical: 45,
    justifyContent: "center",
    alignItems: "center",
  },

  loginCard: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 30,
    paddingVertical: 38,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E6ECF5",
    elevation: 8,
    shadowColor: "#17365F",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.10,
    shadowRadius: 25,
  },

  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 20,
  },

  cardIconText: {
    color: "#2563EB",
    fontSize: 27,
    fontWeight: "bold",
  },

  welcomeTitle: {
    color: "#14294D",
    fontSize: 27,
    fontWeight: "800",
    textAlign: "center",
  },

  loginSubtitle: {
    color: "#718096",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 28,
  },

  domainBox: {
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#D8E8FF",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 24,
  },

  domainLabel: {
    color: "#64748B",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.3,
  },

  domainValue: {
    color: "#1D5FD0",
    fontSize: 19,
    fontWeight: "800",
    marginTop: 7,
  },

  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    paddingVertical: 17,
    paddingHorizontal: 15,
    borderRadius: 11,
    gap: 12,
    elevation: 3,
    shadowColor: "#2563EB",
    shadowOpacity: 0.22,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  disabledButton: {
    opacity: 0.6,
  },

  googleIcon: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "900",
  },

  googleButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  restrictionText: {
    color: "#8491A5",
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 20,
  },

  errorBox: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
    borderWidth: 1,
    borderRadius: 9,
    padding: 12,
    marginBottom: 16,
  },

  errorText: {
    color: "#B91C1C",
    fontSize: 12,
    textAlign: "center",
  },

  cardDivider: {
    height: 1,
    backgroundColor: "#E8EDF4",
    marginVertical: 24,
  },

  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    gap: 9,
  },

  securityIcon: {
    color: "#16A34A",
    fontSize: 14,
    fontWeight: "bold",
  },

  securityText: {
    color: "#64748B",
    fontSize: 12,
  },

  copyright: {
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 25,
    textAlign: "center",
  },
});
