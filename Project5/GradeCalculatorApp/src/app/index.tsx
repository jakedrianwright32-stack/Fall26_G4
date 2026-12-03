
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [course, setCourse] = useState('');
  const [assignments, setAssignments] = useState('');
  const [quizzes, setQuizzes] = useState('');
  const [exams, setExams] = useState('');
  const [finalWeight, setFinalWeight] = useState('');
  const [finalGrade, setFinalGrade] = useState('');
  const [desiredGrade, setDesiredGrade] = useState('');

  const [courseResult, setCourseResult] = useState<number | null>(null);
  const [requiredResult, setRequiredResult] = useState<number | null>(null);
  const [error, setError] = useState('');

  const letterGrade = (grade: number) => {
    if (grade >= 90) return 'A';
    if (grade >= 80) return 'B';
    if (grade >= 70) return 'C';
    if (grade >= 60) return 'D';
    return 'F';
  };

  const validateGrades = (values: string[]) => {
    for (const value of values) {
      if (value.trim() === '') {
        setError('Please complete all required grade fields.');
        return false;
      }

      const number = Number(value);

      if (!Number.isFinite(number) || number < 0 || number > 100) {
        setError('Enter grades and percentages between 0 and 100.');
        return false;
      }
    }

    return true;
  };

  const calculateGrade = () => {
    setError('');
    setCourseResult(null);

    const values = [
      assignments,
      quizzes,
      exams,
      finalWeight,
      finalGrade,
    ];

    if (!validateGrades(values)) return;

    const assignmentGrade = Number(assignments);
    const quizGrade = Number(quizzes);
    const examGrade = Number(exams);
    const weight = Number(finalWeight);
    const finalExamGrade = Number(finalGrade);

    if (weight <= 0 || weight > 100) {
      setError('Final exam weight must be greater than 0 and no more than 100%.');
      return;
    }

    const courseworkAverage =
      (assignmentGrade + quizGrade + examGrade) / 3;

    const courseworkWeight = 100 - weight;

    const result =
      courseworkAverage * (courseworkWeight / 100) +
      finalExamGrade * (weight / 100);

    setCourseResult(result);
  };

  const calculateRequiredScore = () => {
    setError('');
    setRequiredResult(null);

    const values = [
      assignments,
      quizzes,
      exams,
      finalWeight,
      desiredGrade,
    ];

    if (!validateGrades(values)) return;

    const weight = Number(finalWeight);
    const target = Number(desiredGrade);

    if (weight <= 0 || weight > 100) {
      setError('Final exam weight must be greater than 0 and no more than 100%.');
      return;
    }

    const courseworkAverage =
      (Number(assignments) + Number(quizzes) + Number(exams)) / 3;

    const courseworkContribution =
      courseworkAverage * ((100 - weight) / 100);

    const needed =
      (target - courseworkContribution) / (weight / 100);

    setRequiredResult(needed);
  };

  const resetCalculator = () => {
    setCourse('');
    setAssignments('');
    setQuizzes('');
    setExams('');
    setFinalWeight('');
    setFinalGrade('');
    setDesiredGrade('');
    setCourseResult(null);
    setRequiredResult(null);
    setError('');
  };

  const GradeInput = ({
    label,
    value,
    onChangeText,
    placeholder = 'Enter percentage',
  }: {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
  }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType="decimal-pad"
        placeholderTextColor="#8A94A6"
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Final Grade Calculator</Text>
            <Text style={styles.subtitle}>
              Calculate your course grade and plan for your final exam.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Course Information</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Course Name</Text>
              <TextInput
                style={styles.input}
                value={course}
                onChangeText={setCourse}
                placeholder="Example: CSCI 4221"
                placeholderTextColor="#8A94A6"
              />
            </View>

            <Text style={styles.sectionTitle}>Enter Your Grades</Text>

            <GradeInput
              label="Assignment Average (%)"
              value={assignments}
              onChangeText={setAssignments}
            />

            <GradeInput
              label="Quiz Average (%)"
              value={quizzes}
              onChangeText={setQuizzes}
            />

            <GradeInput
              label="Exam Average (%)"
              value={exams}
              onChangeText={setExams}
            />

            <GradeInput
              label="Final Exam Weight (%)"
              value={finalWeight}
              onChangeText={setFinalWeight}
              placeholder="Example: 25"
            />

            <GradeInput
              label="Final Exam Grade (%)"
              value={finalGrade}
              onChangeText={setFinalGrade}
            />

            {error !== '' && (
              <Text style={styles.error}>{error}</Text>
            )}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={calculateGrade}
            >
              <Text style={styles.buttonText}>Calculate Grade</Text>
            </TouchableOpacity>

            {courseResult !== null && (
              <View style={styles.resultBox}>
                <Text style={styles.resultHeading}>
                  {course || 'Your Course'} Result
                </Text>
                <Text style={styles.resultNumber}>
                  {courseResult.toFixed(2)}%
                </Text>
                <Text style={styles.resultLetter}>
                  Letter Grade: {letterGrade(courseResult)}
                </Text>
              </View>
            )}

            <View style={styles.separator} />

            <Text style={styles.sectionTitle}>
              Final Exam Score Predictor
            </Text>
            <Text style={styles.helperText}>
              What score do you need on your final exam to reach your
              desired course grade?
            </Text>

            <GradeInput
              label="Desired Final Course Grade (%)"
              value={desiredGrade}
              onChangeText={setDesiredGrade}
              placeholder="Example: 90"
            />

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={calculateRequiredScore}
            >
              <Text style={styles.buttonText}>
                Calculate Required Score
              </Text>
            </TouchableOpacity>

            {requiredResult !== null && (
              <View style={styles.resultBox}>
                {requiredResult <= 0 ? (
                  <>
                    <Text style={styles.resultHeading}>
                      Target Already Reached
                    </Text>
                    <Text style={styles.resultLetter}>
                      You have already reached your desired grade based
                      on your coursework.
                    </Text>
                  </>
                ) : requiredResult > 100 ? (
                  <>
                    <Text style={styles.resultHeading}>
                      Target Not Possible
                    </Text>
                    <Text style={styles.resultLetter}>
                      You would need {requiredResult.toFixed(2)}% on the
                      final exam, which is above 100%.
                    </Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.resultHeading}>
                      Required Final Exam Score
                    </Text>
                    <Text style={styles.resultNumber}>
                      {requiredResult.toFixed(2)}%
                    </Text>
                    <Text style={styles.resultLetter}>
                      Letter Grade: {letterGrade(requiredResult)}
                    </Text>
                  </>
                )}
              </View>
            )}

            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetCalculator}
            >
              <Text style={styles.resetText}>Reset Calculator</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>
            CSCI 4221 | Group 4 | Final Grade Calculator
          </Text>
          <Text style={styles.footer}>
            Jakedrian Wright • Jalen Davis • Malachi Johnson
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF3F9',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#174A8B',
    padding: 25,
    borderRadius: 16,
    marginBottom: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#E0EBF8',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#174A8B',
    marginTop: 12,
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26364A',
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#F7F9FC',
    borderWidth: 1,
    borderColor: '#D5DEEA',
    borderRadius: 9,
    padding: 13,
    fontSize: 16,
    color: '#172B46',
  },
  primaryButton: {
    backgroundColor: '#174A8B',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  secondaryButton: {
    backgroundColor: '#287A63',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  resetButton: {
    borderWidth: 1,
    borderColor: '#174A8B',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  resetText: {
    color: '#174A8B',
    fontSize: 15,
    fontWeight: 'bold',
  },
  resultBox: {
    backgroundColor: '#E8F2FF',
    padding: 18,
    borderRadius: 10,
    marginTop: 18,
    alignItems: 'center',
  },
  resultHeading: {
    color: '#174A8B',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultNumber: {
    color: '#174A8B',
    fontSize: 34,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  resultLetter: {
    color: '#26364A',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  helperText: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 15,
  },
  error: {
    color: '#C62828',
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '600',
  },
  separator: {
    height: 1,
    backgroundColor: '#DDE5EF',
    marginVertical: 25,
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
    marginTop: 15,
  },
});

