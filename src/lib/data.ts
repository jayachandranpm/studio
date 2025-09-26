export const timeSeriesData = [
  { date: '2024-01-01', sales: 4000 },
  { date: '2024-01-02', sales: 3000 },
  { date: '2024-01-03', sales: 2000 },
  { date: '2024-01-04', sales: 2780 },
  { date: '2024-01-05', sales: 1890 },
  { date: '2024-01-06', sales: 2390 },
  { date: '2024-01-07', sales: 3490 },
  { date: '2024-01-08', sales: 3200 },
  { date: '2024-01-09', sales: 3800 },
  { date: '2024-01-10', sales: 4100 },
  { date: '2024-01-11', sales: 3900 },
  { date: '2024-01-12', sales: 4300 },
];

export const modelPerformanceData = [
  { model: 'Logistic Regression', accuracy: 86, precision: 88, recall: 85 },
  { model: 'Random Forest', accuracy: 92, precision: 94, recall: 91 },
  { model: 'XGBoost', accuracy: 94, precision: 95, recall: 93 },
  { model: 'SVM', accuracy: 89, precision: 90, recall: 88 },
  { model: 'Neural Network', accuracy: 91, precision: 92, recall: 90 },
];

export const recentModelsData = [
  { name: 'Customer Churn Predictor', algorithm: 'XGBoost', accuracy: 94.2, date: '2024-07-20' },
  { name: 'Sales Forecast Q3', algorithm: 'Random Forest Regressor', accuracy: 89.5, date: '2024-07-18' },
  { name: 'Fraud Detection v2', algorithm: 'Neural Network', accuracy: 91.0, date: '2024-07-15' },
];

export const sampleDataset = {
  name: 'customer_churn.csv',
  columns: [
    'customerID', 'gender', 'SeniorCitizen', 'Partner', 'Dependents', 
    'tenure', 'PhoneService', 'MultipleLines', 'InternetService', 'OnlineSecurity',
    'OnlineBackup', 'DeviceProtection', 'TechSupport', 'StreamingTV', 
    'StreamingMovies', 'Contract', 'PaperlessBilling', 'PaymentMethod',
    'MonthlyCharges', 'TotalCharges', 'Churn'
  ],
  rows: [
    { customerID: '7590-VHVEG', gender: 'Female', SeniorCitizen: 0, Partner: 'Yes', Dependents: 'No', tenure: 1, PhoneService: 'No', MultipleLines: 'No phone service', InternetService: 'DSL', OnlineSecurity: 'No', OnlineBackup: 'Yes', DeviceProtection: 'No', TechSupport: 'No', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'Month-to-month', PaperlessBilling: 'Yes', PaymentMethod: 'Electronic check', MonthlyCharges: 29.85, TotalCharges: 29.85, Churn: 'No' },
    { customerID: '5575-GNVDE', gender: 'Male', SeniorCitizen: 0, Partner: 'No', Dependents: 'No', tenure: 34, PhoneService: 'Yes', MultipleLines: 'No', InternetService: 'DSL', OnlineSecurity: 'Yes', OnlineBackup: 'No', DeviceProtection: 'Yes', TechSupport: 'No', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'One year', PaperlessBilling: 'No', PaymentMethod: 'Mailed check', MonthlyCharges: 56.95, TotalCharges: 1889.5, Churn: 'No' },
    { customerID: '3668-QPYBK', gender: 'Male', SeniorCitizen: 0, Partner: 'No', Dependents: 'No', tenure: 2, PhoneService: 'Yes', MultipleLines: 'No', InternetService: 'DSL', OnlineSecurity: 'Yes', OnlineBackup: 'Yes', DeviceProtection: 'No', TechSupport: 'No', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'Month-to-month', PaperlessBilling: 'Yes', PaymentMethod: 'Mailed check', MonthlyCharges: 53.85, TotalCharges: 108.15, Churn: 'Yes' },
    { customerID: '7795-CFOCW', gender: 'Male', SeniorCitizen: 0, Partner: 'No', Dependents: 'No', tenure: 45, PhoneService: 'No', MultipleLines: 'No phone service', InternetService: 'DSL', OnlineSecurity: 'Yes', OnlineBackup: 'No', DeviceProtection: 'Yes', TechSupport: 'Yes', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'One year', PaperlessBilling: 'No', PaymentMethod: 'Bank transfer (automatic)', MonthlyCharges: 42.3, TotalCharges: 1840.75, Churn: 'No' },
    { customerID: '9237-HQITU', gender: 'Female', SeniorCitizen: 0, Partner: 'No', Dependents: 'No', tenure: 2, PhoneService: 'Yes', MultipleLines: 'No', InternetService: 'Fiber optic', OnlineSecurity: 'No', OnlineBackup: 'No', DeviceProtection: 'No', TechSupport: 'No', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'Month-to-month', PaperlessBilling: 'Yes', PaymentMethod: 'Electronic check', MonthlyCharges: 70.7, TotalCharges: 151.65, Churn: 'Yes' },
    { customerID: '9305-CDSKC', gender: 'Female', SeniorCitizen: 0, Partner: 'No', Dependents: 'No', tenure: 8, PhoneService: 'Yes', MultipleLines: 'Yes', InternetService: 'Fiber optic', OnlineSecurity: 'No', OnlineBackup: 'No', DeviceProtection: 'Yes', TechSupport: 'No', StreamingTV: 'Yes', StreamingMovies: 'Yes', Contract: 'Month-to-month', PaperlessBilling: 'Yes', PaymentMethod: 'Electronic check', MonthlyCharges: 99.65, TotalCharges: 820.5, Churn: 'Yes' },
    { customerID: '1452-KIOVK', gender: 'Male', SeniorCitizen: 0, Partner: 'No', Dependents: 'Yes', tenure: 22, PhoneService: 'Yes', MultipleLines: 'Yes', InternetService: 'Fiber optic', OnlineSecurity: 'No', OnlineBackup: 'Yes', DeviceProtection: 'No', TechSupport: 'No', StreamingTV: 'Yes', StreamingMovies: 'No', Contract: 'Month-to-month', PaperlessBilling: 'Yes', PaymentMethod: 'Credit card (automatic)', MonthlyCharges: 89.1, TotalCharges: 1949.4, Churn: 'No' },
    { customerID: '6713-OKOMC', gender: 'Female', SeniorCitizen: 0, Partner: 'No', Dependents: 'No', tenure: 10, PhoneService: 'No', MultipleLines: 'No phone service', InternetService: 'DSL', OnlineSecurity: 'Yes', OnlineBackup: 'No', DeviceProtection: 'No', TechSupport: 'No', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'Month-to-month', PaperlessBilling: 'No', PaymentMethod: 'Mailed check', MonthlyCharges: 29.75, TotalCharges: 301.9, Churn: 'No' },
    { customerID: '7892-POOKP', gender: 'Female', SeniorCitizen: 0, Partner: 'Yes', Dependents: 'No', tenure: 28, PhoneService: 'Yes', MultipleLines: 'Yes', InternetService: 'Fiber optic', OnlineSecurity: 'No', OnlineBackup: 'No', DeviceProtection: 'Yes', TechSupport: 'Yes', StreamingTV: 'Yes', StreamingMovies: 'Yes', Contract: 'Month-to-month', PaperlessBilling: 'Yes', PaymentMethod: 'Electronic check', MonthlyCharges: 104.8, TotalCharges: 3046.05, Churn: 'Yes' },
    { customerID: '6388-TABGU', gender: 'Male', SeniorCitizen: 0, Partner: 'No', Dependents: 'Yes', tenure: 62, PhoneService: 'Yes', MultipleLines: 'No', InternetService: 'DSL', OnlineSecurity: 'Yes', OnlineBackup: 'Yes', DeviceProtection: 'No', TechSupport: 'No', StreamingTV: 'No', StreamingMovies: 'No', Contract: 'One year', PaperlessBilling: 'No', PaymentMethod: 'Bank transfer (automatic)', MonthlyCharges: 56.15, TotalCharges: 3487.95, Churn: 'No' },
  ]
};

export const rocCurveData = [
    { fpr: 0.0, tpr: 0.0, name: 'ROC' },
    { fpr: 0.01, tpr: 0.15, name: 'ROC' },
    { fpr: 0.05, tpr: 0.35, name: 'ROC' },
    { fpr: 0.1, tpr: 0.55, name: 'ROC' },
    { fpr: 0.2, tpr: 0.75, name: 'ROC' },
    { fpr: 0.3, tpr: 0.85, name: 'ROC' },
    { fpr: 0.5, tpr: 0.95, name: 'ROC' },
    { fpr: 0.7, tpr: 0.98, name: 'ROC' },
    { fpr: 1.0, tpr: 1.0, name: 'ROC' },
    { fpr: 0.0, tpr: 0.0, name: 'Baseline' },
    { fpr: 1.0, tpr: 1.0, name: 'Baseline' },
];

export const confusionMatrixData = {
    labels: ['Negative', 'Positive'],
    values: [[1280, 50], [120, 250]]
};
