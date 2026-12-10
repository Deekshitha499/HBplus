
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

import { useAuth } from "../context/AuthContext";

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  const displayName = user?.displayName || "User";
  const email = user?.email || "No email available";

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        <Text style={styles.logo}>HBPLUS</Text>
        <Text style={styles.subtitle}>Management Portal</Text>

        <View style={styles.menu}>
          <TouchableOpacity
            style={[
              styles.menuItem,
              activeTab === "dashboard" && styles.activeMenuItem,
            ]}
            onPress={() => setActiveTab("dashboard")}
          >
            <Text
              style={[
                styles.menuText,
                activeTab === "dashboard" && styles.activeMenuText,
              ]}
            >
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.menuItem,
              activeTab === "employees" && styles.activeMenuItem,
            ]}
            onPress={() => setActiveTab("employees")}
          >
            <Text
              style={[
                styles.menuText,
                activeTab === "employees" && styles.activeMenuText,
              ]}
            >
              Employee Management
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sidebarBottom}>
          <Text style={styles.loggedInLabel}>Logged in as</Text>
          <Text style={styles.sidebarEmail} numberOfLines={1}>
            {email}
          </Text>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.mainContent}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.pageTitle}>
              {activeTab === "dashboard"
                ? "Dashboard"
                : "Employee Management"}
            </Text>
            <Text style={styles.pageSubtitle}>
              HBPlus Management Portal
            </Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileName}>{displayName}</Text>
            <Text style={styles.profileEmail}>{email}</Text>
          </View>
        </View>

        {activeTab === "dashboard" ? (
          <View style={styles.dashboardContent}>
            <Text style={styles.welcomeTitle}>
              Welcome, {displayName}!
            </Text>

            <Text style={styles.welcomeSubtitle}>
              Welcome to your HBPlus management dashboard.
            </Text>

            <View style={styles.cardContainer}>
              <View style={styles.card}>
                <Text style={styles.cardLabel}>Account Status</Text>
                <Text style={styles.cardValue}>Active</Text>
                <Text style={styles.cardDescription}>
                  Successfully authenticated
                </Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.cardLabel}>Login Method</Text>
                <Text style={styles.cardValue}>Google OAuth</Text>
                <Text style={styles.cardDescription}>
                  Google authentication enabled
                </Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.cardLabel}>User Profile</Text>
                <Text style={styles.cardValue}>Verified</Text>
                <Text style={styles.cardDescription}>
                  Signed in with Google
                </Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.sectionTitle}>Account Information</Text>

              <Text style={styles.infoLabel}>Name</Text>
              <Text style={styles.infoValue}>{displayName}</Text>

              <Text style={styles.infoLabel}>Email Address</Text>
              <Text style={styles.infoValue}>{email}</Text>

              <Text style={styles.infoLabel}>Authentication</Text>
              <Text style={styles.infoValue}>Google OAuth 2.0</Text>
            </View>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => setActiveTab("employees")}
            >
              <Text style={styles.primaryButtonText}>
                Go to Employee Management
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.employeeContent}>
            <EmployeesScreen />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F4F6FA",
    minHeight: "100%",
  },
  sidebar: {
    width: 245,
    backgroundColor: "#172554",
    padding: 22,
    justifyContent: "space-between",
  },
  logo: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  subtitle: {
    color: "#CBD5E1",
    fontSize: 12,
    marginTop: 5,
  },
  menu: {
    marginTop: 45,
    flex: 1,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  activeMenuItem: {
    backgroundColor: "#2563EB",
  },
  menuText: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "500",
  },
  activeMenuText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  sidebarBottom: {
    borderTopWidth: 1,
    borderTopColor: "#334155",
    paddingTop: 18,
  },
  loggedInLabel: {
    color: "#94A3B8",
    fontSize: 11,
  },
  sidebarEmail: {
    color: "#FFFFFF",
    fontSize: 12,
    marginTop: 5,
    marginBottom: 15,
  },
  logoutButton: {
    backgroundColor: "#DC2626",
    padding: 12,
    borderRadius: 7,
    alignItems: "center",
  },
  logoutText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  mainContent: {
    flex: 1,
    padding: 25,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172554",
  },
  pageSubtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 5,
  },
  profile: {
    alignItems: "flex-end",
  },
  profileName: {
    color: "#172554",
    fontWeight: "bold",
    fontSize: 14,
  },
  profileEmail: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 4,
  },
  dashboardContent: {
    paddingTop: 30,
  },
  welcomeTitle: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#172554",
  },
  welcomeSubtitle: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 8,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 25,
    gap: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 10,
    minWidth: 180,
    flex: 1,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardLabel: {
    color: "#64748B",
    fontSize: 13,
  },
  cardValue: {
    color: "#1D4ED8",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 12,
  },
  cardDescription: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 7,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 10,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionTitle: {
    color: "#172554",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 18,
  },
  infoLabel: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 12,
  },
  infoValue: {
    color: "#172554",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 25,
    alignSelf: "flex-start",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  employeeContent: {
    paddingTop: 20,
  },
});
