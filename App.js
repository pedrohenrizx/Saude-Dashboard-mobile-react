import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Caminhada leve (15 min)', completed: true },
    { id: 2, title: 'Trocar curativo', completed: false },
    { id: 3, title: 'Beber 2 litros de água', completed: false },
  ]);

  const [medications, setMedications] = useState([
    { id: 1, name: 'Paracetamol 750mg', time: '08:00', confirmed: true },
    { id: 2, name: 'Antibiótico', time: '12:00', confirmed: false },
    { id: 3, name: 'Anti-inflamatório', time: '20:00', confirmed: false },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const toggleMedication = (id) => {
    setMedications(medications.map(med => med.id === id ? { ...med, confirmed: !med.confirmed } : med));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard Pós-Operatório</Text>
        <Text style={styles.headerSubtitle}>Paciente: João Silva</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>

        {/* 1. Barra de progresso da recuperação */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recuperação: Dia 4 de 15</Text>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBarFill, { width: `${(4 / 15) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>Faltam 11 dias para a alta completa.</Text>
        </View>

        {/* 2. Lista de tarefas diárias (Checklist) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tarefas Diárias</Text>
          {tasks.map(task => (
            <TouchableOpacity key={task.id} style={styles.taskCard} onPress={() => toggleTask(task.id)}>
              <MaterialIcons
                name={task.completed ? "check-circle" : "radio-button-unchecked"}
                size={24}
                color={task.completed ? "#2ECC40" : "#666"}
              />
              <Text style={[styles.taskText, task.completed && styles.taskTextCompleted]}>
                {task.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 3. Card de medicação com horários e botões */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medicação de Hoje</Text>
          {medications.map(med => (
            <View key={med.id} style={styles.medCard}>
              <View style={styles.medInfo}>
                <FontAwesome5 name="pills" size={20} color="#001F3F" />
                <View style={styles.medTextContainer}>
                  <Text style={styles.medName}>{med.name}</Text>
                  <Text style={styles.medTime}>{med.time}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.confirmButton, med.confirmed && styles.confirmButtonActive]}
                onPress={() => toggleMedication(med.id)}
              >
                <Text style={[styles.confirmButtonText, med.confirmed && styles.confirmButtonTextActive]}>
                  {med.confirmed ? 'Confirmado' : 'Confirmar'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* 4. Seção de 'Sinais de Alerta' */}
        <View style={[styles.section, styles.warningSection]}>
          <View style={styles.warningHeader}>
            <MaterialIcons name="warning" size={24} color="#FF4136" />
            <Text style={styles.warningTitle}>Sinais de Alerta</Text>
          </View>
          <Text style={styles.warningText}>
            Entre em contato com o médico imediatamente se observar:
          </Text>
          <View style={styles.warningList}>
            <Text style={styles.warningListItem}>• Febre acima de 38°C</Text>
            <Text style={styles.warningListItem}>• Dor intensa que não melhora com remédios</Text>
            <Text style={styles.warningListItem}>• Sangramento excessivo no curativo</Text>
            <Text style={styles.warningListItem}>• Falta de ar ou dor no peito</Text>
          </View>
          <TouchableOpacity style={styles.callDoctorButton}>
            <MaterialIcons name="phone" size={20} color="#FFF" />
            <Text style={styles.callDoctorText}>Ligar para o Médico</Text>
          </TouchableOpacity>
        </View>

        <View style={{height: 40}} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  header: {
    backgroundColor: '#001F3F',
    padding: 20,
    paddingTop: 50,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#E0E0E0',
    fontSize: 16,
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#001F3F',
    marginBottom: 15,
  },

  // Progress Bar
  progressBarContainer: {
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#2ECC40',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },

  // Tasks
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  taskText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },

  // Medication
  medCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  medInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  medTextContainer: {
    marginLeft: 15,
  },
  medName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  medTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  confirmButton: {
    borderWidth: 1,
    borderColor: '#001F3F',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  confirmButtonActive: {
    backgroundColor: '#2ECC40',
    borderColor: '#2ECC40',
  },
  confirmButtonText: {
    color: '#001F3F',
    fontWeight: 'bold',
    fontSize: 12,
  },
  confirmButtonTextActive: {
    color: '#FFF',
  },

  // Warnings
  warningSection: {
    borderColor: '#FF4136',
    borderWidth: 1,
    backgroundColor: '#FFF0F0',
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF4136',
    marginLeft: 10,
  },
  warningText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  warningList: {
    marginBottom: 15,
  },
  warningListItem: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  callDoctorButton: {
    backgroundColor: '#FF4136',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
  },
  callDoctorText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});
