const questionsData = [
  {
    "id": 1,
    "question": "An economist collects the annual GDP for 15 different countries for the year 2024. How should this dataset be classified?",
    "options": {
      "a": "Cross-sectional data",
      "b": "Stochastic data",
      "c": "Time series data",
      "d": "Panel data"
    },
    "correct": "a",
    "assignment": 1
  },
  {
    "id": 2,
    "question": "A time series is defined as weakly stationary. Which condition must be satisfied?",
    "options": {
      "a": "The series shows no trends but can have seasonality",
      "b": "The mean is constant, the variance is constant, and the covariance depends only on the time lag",
      "c": "The distribution of the data is multivariate normal",
      "d": "The mean and variance are constant, and the joint distribution is time-invariant"
    },
    "correct": "b",
    "assignment": 1
  },
  {
    "id": 3,
    "question": "Why is the order of observations essential in time-series analysis?",
    "options": {
      "a": "It determines which statistical tests may be applied",
      "b": "It ensures missing values do not affect results",
      "c": "It preserves temporal relationships among observations",
      "d": "Order does not matter because only the values are analysed"
    },
    "correct": "c",
    "assignment": 1
  },
  {
    "id": 4,
    "question": "Which scenario best describes panel (or longitudinal) data?",
    "options": {
      "a": "The heights of all students in a classroom measured today",
      "b": "The quarterly student enrolment of one university over 20 years",
      "c": "Annual sales for 20 stores from 2015 to 2024",
      "d": "The daily closing price of a single stock over 10 years"
    },
    "correct": "c",
    "assignment": 1
  },
  {
    "id": 5,
    "question": "Which graphical pattern most clearly indicates that a time series {\ud835\udc4b\ud835\udc61 }is non-stationary?",
    "options": {
      "a": "\ud835\udc4b\ud835\udc61fluctuates around a constant mean \ud835\udf07.",
      "b": "The mean function \ud835\udc38[\ud835\udc4b\ud835\udc61 ]changes systematically with \ud835\udc61",
      "c": "Var(\ud835\udc4b\ud835\udc61)appears constant for all \ud835\udc61.",
      "d": "The series shows irregular noise with no visible structure but constant scale."
    },
    "correct": "b",
    "assignment": 1
  },
  {
    "id": 6,
    "question": "An analyst observes that the autocorrelation at lag 5 for daily stock returns is approximately \u22120.8. What is the most appropriate interpretation?",
    "options": {
      "a": "A higher-than-average return today is strongly associated with a lower-than-average return five days later",
      "b": "The stock\u2019s returns are non-stationary",
      "c": "There is almost no relationship between today\u2019s return and the return five days earlier",
      "d": "A higher-than-average return today is associated with a higher-than-average return five days later"
    },
    "correct": "a",
    "assignment": 1
  },
  {
    "id": 7,
    "question": "Which statement best defines strong (strict) stationarity?",
    "options": {
      "a": "Any non-linear transformation of the process remains stationary",
      "b": "The process has no seasonal or cyclical patterns",
      "c": "The joint probability distribution remains the same when shifted in time",
      "d": "The process must have constant mean and finite variance"
    },
    "correct": "c",
    "assignment": 1
  },
  {
    "id": 8,
    "question": "A model of the form \ud835\udc4c\ud835\udc61 = \ud835\udc4e + \ud835\udc4f\ud835\udc61 + \ud835\udc52\ud835\udc61 (where \ud835\udc4f \u2260 0) is not stationary. Why?",
    "options": {
      "a": "The covariance depends on time",
      "b": "The mean changes over time",
      "c": "The variance depends on time",
      "d": "The random error term makes it non-stationary"
    },
    "correct": "b",
    "assignment": 1
  },
  {
    "id": 9,
    "question": "Which issue is commonly associated with short time-series datasets?",
    "options": {
      "a": "Overfitting caused by an excessively large number of observations",
      "b": "High computational complexity during estimation",
      "c": "Difficulty in detecting seasonal behaviour",
      "d": "Limited ability to capture long-term patterns"
    },
    "correct": "d",
    "assignment": 1
  },
  {
    "id": 10,
    "question": "Why does weak stationarity imply strong stationarity for a Gaussian time series?",
    "options": {
      "a": "Because the multivariate normal density is always time-invariant",
      "b": "Because a Gaussian distribution is symmetric around its mean",
      "c": "Because the first two moments fully determine a multivariate normal distribution",
      "d": "Because Gaussian processes cannot have trends or seasonality"
    },
    "correct": "c",
    "assignment": 1
  },
  {
    "id": 11,
    "question": "Which characteristics correctly define a white noise sequence {\ud835\udf00\ud835\udc61 }?",
    "options": {
      "a": "Mean not equal to zero and variance increasing in \ud835\udc61.",
      "b": "Errors correlated across time.",
      "c": "Errors independent and identically distributed with mean 0and constant variance.",
      "d": "Errors normally distributed with mean 1."
    },
    "correct": "c",
    "assignment": 2
  },
  {
    "id": 12,
    "question": "What is the primary purpose of using a moving average method in time series analysis?",
    "options": {
      "a": "To identify seasonal patterns in the data",
      "b": "To smooth out fluctuations and highlight trends over time",
      "c": "To predict future values with high accuracy",
      "d": "To analyse the relationship between two different time series"
    },
    "correct": "b",
    "assignment": 2
  },
  {
    "id": 13,
    "question": "Which of the following best describes a random walk model?",
    "options": {
      "a": "A model where future values are a linear combination of past values.",
      "b": "A model where each value is the sum of all previous random errors plus the current error.",
      "c": "A model that predicts values based on seasonal patterns.",
      "d": "A model that uses moving averages to smooth out fluctuations."
    },
    "correct": "b",
    "assignment": 2
  },
  {
    "id": 14,
    "question": "What is the fundamental distinction between how an AR(p) model and an MA(q) model incorporate past information to predict the current value \ud835\udc4c\ud835\udc61?",
    "options": {
      "a": "AR(p) models are always non-stationary, whereas MA(q) models are always stationary.",
      "b": "AR(p) models are linear combinations of past values of the series, while MA(q) models are linear combinations of past forecast errors.",
      "c": "AR(p) models use past forecast errors, while MA(q) models use past values of the series.",
      "d": "AR(p) models can only capture positive autocorrelation, while MA(q) models can capture both positive and negative autocorrelation."
    },
    "correct": "b",
    "assignment": 2
  },
  {
    "id": 15,
    "question": "For a stationary AR (1) model \ud835\udc4c\ud835\udc61 = \ud835\udf19\ud835\udc4c\ud835\udc61\u22121 + \ud835\udf00\ud835\udc61 , how does the magnitude of the coefficient \ud835\udf19influence the ACF?",
    "options": {
      "a": "As \u2223 \ud835\udf19 \u2223 gets closer to 1, the ACF decays more slowly.",
      "b": "As \u2223 \ud835\udf19 \u2223 gets closer to 0, the ACF decays more slowly.",
      "c": "The sign of \ud835\udf19determines the decay speed and the magnitude determines oscillation.",
      "d": "The ACF is always 1at lag 1and 0 afterward, regardless of \ud835\udf19."
    },
    "correct": "a",
    "assignment": 2
  },
  {
    "id": 16,
    "question": "For a stationary Autoregressive process AR(p), how does the Autocorrelation Function (ACF) typically behave?",
    "options": {
      "a": "It remains close to 1for all lags.",
      "b": "It decreases gradually with the lag, often in an exponential pattern.",
      "c": "It drops to zero immediately after a finite number of lags.",
      "d": "It shows a spike only at the seasonal lag."
    },
    "correct": "b",
    "assignment": 2
  },
  {
    "id": 17,
    "question": "For a pure MA (1) process, what is the autocovariance \ud835\udefe(\ud835\udc58)for any lag \ud835\udc58 > 1?",
    "options": {
      "a": "A value that decays exponentially.",
      "b": "A positive constant for all lags.",
      "c": "0",
      "d": "A negative constant for all lags."
    },
    "correct": "c",
    "assignment": 2
  },
  {
    "id": 18,
    "question": "What does the partial autocorrelation function (PACF) measure?",
    "options": {
      "a": "The total correlation between all past values of the time series.",
      "b": "The correlation between \ud835\udc4c\ud835\udc61and \ud835\udc4c\ud835\udc61\u2212\ud835\udc58while controlling for intermediate values.",
      "c": "The mean of the time series over different lags.",
      "d": "The variance of the time series at each lag."
    },
    "correct": "b",
    "assignment": 2
  },
  {
    "id": 19,
    "question": "In time series decomposition, what does the term \u201csecular trend\u201d \ud835\udc47\ud835\udc61 represent?",
    "options": {
      "a": "The predictable, calendar-related fluctuations within a year.",
      "b": "The unpredictable, random shocks or noise remaining after all other components are removed.",
      "c": "The long-term, sustained upward or downward movement in the series\u2019 average level.",
      "d": "The wave-like fluctuations that occur over multiple years, such as business cycles."
    },
    "correct": "c",
    "assignment": 2
  },
  {
    "id": 20,
    "question": "If you decompose a time series and find that the residual component is not a white noise process (e.g., it has a non-zero mean or autocorrelation), what does this imply?",
    "options": {
      "a": "The trend and seasonal components have been inadequately estimated.",
      "b": "The cyclical component is the most dominant feature of the series.",
      "c": "The original time series was stationary.",
      "d": "The decomposition has successfully captured all systematic patterns."
    },
    "correct": "a",
    "assignment": 2
  },
  {
    "id": 21,
    "question": "What is the purpose of plotting the ACF and PACF in this code? library(forecast) data <- ts(c(2,4,6,8,10,12,14)) acf(data, main=\"ACF Plot\") pacf(data, main=\"PACF Plot\")",
    "options": {
      "a": "To identify the best ARIMA model parameters for the data.",
      "b": "To check if the time series is stationary.",
      "c": "To visualize the forecasted values for future periods.",
      "d": "To perform the ADF test on the data."
    },
    "correct": "a",
    "assignment": 3
  },
  {
    "id": 22,
    "question": "In the notation for a seasonal ARIMA model, SARIMA(p,d,q)\u00d7(P,D,Q)s, what does the parameter 'D' represent?",
    "options": {
      "a": "The order of the regular differencing.",
      "b": "The order of the seasonal moving average component.",
      "c": "The period of the seasonality.",
      "d": "The number of seasonal differences."
    },
    "correct": "d",
    "assignment": 3
  },
  {
    "id": 23,
    "question": "If one differences a non-stationary series Yt twice, to obtain a stationary ARMA series, which of the following is a suitable choice for Yt?",
    "options": {
      "a": "ARIMA(2,1,3)",
      "b": "ARMA(2,3)",
      "c": "ARIMA(1,2,2)",
      "d": "ARMA(2,2)"
    },
    "correct": "c",
    "assignment": 3
  },
  {
    "id": 24,
    "question": "What is the primary feature of seasonality in time series data?",
    "options": {
      "a": "Regular periodic variation with a cycle of one year or more",
      "b": "Random variation observed in the data",
      "c": "Regular periodic variation with a cycle of less than one year",
      "d": "Irregular changes caused by random factors"
    },
    "correct": "c",
    "assignment": 3
  },
  {
    "id": 25,
    "question": "You are studying monthly sales data for a dry fruits store and notices a strong, repeating pattern related to the Diwali each year. To make the data stationary, what type of differencing should be applied?",
    "options": {
      "a": "A lag 12 difference",
      "b": "A second difference",
      "c": "A log transformation",
      "d": "A lag 1 difference"
    },
    "correct": "a",
    "assignment": 3
  },
  {
    "id": 26,
    "question": "Which phase immediately follows the 'Peak' phase in a business cycle?",
    "options": {
      "a": "Trough",
      "b": "Recession",
      "c": "Expansion",
      "d": "Depression"
    },
    "correct": "b",
    "assignment": 3
  },
  {
    "id": 27,
    "question": "You perform the Augmented Dickey-Fuller (ADF) test on a time series which yields a p-value of 0.45. Based on this, what should you conclude?",
    "options": {
      "a": "The series is stationary.",
      "b": "The series is non-stationary.",
      "c": "The results are contradictory and inconclusive.",
      "d": "The series follows a random walk but is stationary around a trend."
    },
    "correct": "b",
    "assignment": 3
  },
  {
    "id": 28,
    "question": "What does the Phillips-Perron (PP) Test focus on in stationarity analysis?",
    "options": {
      "a": "It tests for random walk hypotheses in time series data",
      "b": "It accounts for autocorrelation and heteroskedasticity in error terms",
      "c": "It assumes the series is stationary around a deterministic trend",
      "d": "It is only applicable to deterministic polynomial trends"
    },
    "correct": "b",
    "assignment": 3
  },
  {
    "id": 29,
    "question": "How do cyclical variations differ from seasonal variations in time series analysis?",
    "options": {
      "a": "Seasonal variations are longer in duration than cyclical ones.",
      "b": "Cyclical fluctuations do not have a fixed frequency and usually extend beyond a single year.",
      "c": "Cycles are always caused by climate and weather.",
      "d": "Cyclical patterns are more predictable than seasonal patterns."
    },
    "correct": "b",
    "assignment": 3
  },
  {
    "id": 30,
    "question": "Why is a time series with a unit root considered non-stationary?",
    "options": {
      "a": "Because shocks to the system have a permanent effect on its level.",
      "b": "Because it has a deterministic polynomial trend.",
      "c": "Because it exhibits a fixed, repeating seasonal pattern.",
      "d": "Because its variance changes over time."
    },
    "correct": "a",
    "assignment": 3
  },
  {
    "id": 31,
    "question": "Which of the following information criteria introduces a stronger penalty for adding additional parameters to a model?",
    "options": {
      "a": "Schwarz's Bayesian Criteria (SBC/BIC)",
      "b": "Akaike's Information Criteria (AIC)",
      "c": "Hannan-Quinn Criteria (HQIC)",
      "d": "Sample Inverse Autocorrelation Function (SIACF)"
    },
    "correct": "a",
    "assignment": 4
  },
  {
    "id": 32,
    "question": "The criterion that combines features of AIC and SBC to identify the best model is:",
    "options": {
      "a": "ESACF",
      "b": "SIACF",
      "c": "MINIC",
      "d": "SCAN"
    },
    "correct": "c",
    "assignment": 4
  },
  {
    "id": 33,
    "question": "The Yule-Walker Estimation is being applicable to which type of models?",
    "options": {
      "a": "Pure MA models",
      "b": "Only AR models",
      "c": "Mixed ARMA (p, q) models",
      "d": "Only non-stationary models"
    },
    "correct": "b",
    "assignment": 4
  },
  {
    "id": 34,
    "question": "What is the main advantage of Maximum Likelihood Estimation?",
    "options": {
      "a": "It is only applicable to large sample sizes",
      "b": "It does not require numerical optimization techniques",
      "c": "It is asymptotically unbiased, efficient, sufficient, and consistent for large samples",
      "d": "It can analytically minimize the sum of squares for AR (\u221e) models"
    },
    "correct": "c",
    "assignment": 4
  },
  {
    "id": 35,
    "question": "In Maximum Likelihood Estimation, what is assumed regarding the error terms?",
    "options": {
      "a": "They follow a Normal distribution with mean 0.",
      "b": "They follow a Uniform distribution between -1 and 1.",
      "c": "They are dependent on future values of.",
      "d": "They have a variance that increases with time."
    },
    "correct": "a",
    "assignment": 4
  },
  {
    "id": 36,
    "question": "What is the purpose of \"diagnostic checking\" in time series modelling?",
    "options": {
      "a": "To find the optimal forecasting method for the model",
      "b": "To identify the best parameter values for the model",
      "c": "To validate assumptions of the model",
      "d": "To compare different statistical models for a dataset"
    },
    "correct": "c",
    "assignment": 4
  },
  {
    "id": 37,
    "question": "What is the null hypothesis for both the Box-Pierce and Ljung-Box tests?",
    "options": {
      "a": "The error variance is constant",
      "b": "Data are independent",
      "c": "The model has 0 mean",
      "d": "Errors follow a normal distribution"
    },
    "correct": "b",
    "assignment": 4
  },
  {
    "id": 38,
    "question": "How can ACF and PACF plots be used to detect heteroscedasticity in the residuals?",
    "options": {
      "a": "By examining the ACF and PACF of the squared residuals",
      "b": "By checking if the ACF of residuals cuts off at lag q",
      "c": "By plotting residuals against the theoretical normal quantiles",
      "d": "By ensuring the mean of the residuals is exactly zero"
    },
    "correct": "a",
    "assignment": 4
  },
  {
    "id": 39,
    "question": "Which of the following is a consequence of heteroscedasticity in a time series model?",
    "options": {
      "a": "The parameter estimates are unbiased but not efficient.",
      "b": "Classical testing procedures remain valid.",
      "c": "The estimates of the variance become unbiased.",
      "d": "The parameter estimates become biased."
    },
    "correct": "a",
    "assignment": 4
  },
  {
    "id": 40,
    "question": "Which models can be used to handle heteroscedasticity in error variance?",
    "options": {
      "a": "ARIMA and SARIMA",
      "b": "ARCH and GARCH",
      "c": "DLM and KF",
      "d": "PCA and LDA"
    },
    "correct": "b",
    "assignment": 4
  },
  {
    "id": 41,
    "question": "What does a 95% prediction interval for \ud835\udc66\ud835\udc5b+\ud835\udc59 represent?",
    "options": {
      "a": "The range of all possible values of \ud835\udc66\ud835\udc5b+\ud835\udc59",
      "b": "The range in which \ud835\udc66\ud835\udc5b+\ud835\udc59 is expected to lie with 95% confidence",
      "c": "The maximum value of \ud835\udc66\ud835\udc5b+\ud835\udc59",
      "d": "A fixed value of \ud835\udc66\ud835\udc5b+\ud835\udc59 for forecasting purposes"
    },
    "correct": "b",
    "assignment": 5
  },
  {
    "id": 42,
    "question": "Which of the following is an advantage of using a parsimonious model in time series analysis?",
    "options": {
      "a": "Forecasts are less sensitive to deviations between parameters and their estimates.",
      "b": "They can perfectly capture complex seasonal patterns.",
      "c": "They require a very long realization of the series to be effective.",
      "d": "They always produce the most accurate short-term forecasts."
    },
    "correct": "a",
    "assignment": 5
  },
  {
    "id": 43,
    "question": "Calculate the Root Mean Squared Error (RMSE) for four time periods given the actual values (100, 110, 105, 112) and corresponding forecast values (104, 108, 105, 116).",
    "options": {
      "a": "2.5",
      "b": "3.0",
      "c": "9.0",
      "d": "36.0"
    },
    "correct": "b",
    "assignment": 5
  },
  {
    "id": 44,
    "question": "While evaluating a forecasting model it gives a Theil's U2 statistic of 0.8, what do you conclude?",
    "options": {
      "a": "The model is equivalent to guessing, as it is close to 1.",
      "b": "The model is 20% worse than a na\u00efve forecast.",
      "c": "The model's forecasting accuracy is very high, as the value is close to 0.",
      "d": "The model performs better than a na\u00efve forecast."
    },
    "correct": "d",
    "assignment": 5
  },
  {
    "id": 45,
    "question": "What is the primary purpose of using smoothing techniques in time series forecasting?",
    "options": {
      "a": "To introduce more noise into the data",
      "b": "To reduce random variations and reveal trends",
      "c": "To increase the complexity of forecasting models",
      "d": "To eliminate the need for historical data"
    },
    "correct": "b",
    "assignment": 5
  },
  {
    "id": 46,
    "question": "Which is the key difference between Exponential Moving Average (EMA) and Simple Moving Average (SMA)?",
    "options": {
      "a": "EMA calculates the simple arithmetic mean of the last observations, while SMA uses a smoothing parameter \u03b1",
      "b": "EMA can only be used for data with a clear trend, while SMA cannot.",
      "c": "SMA assigns equal weight to all observations in its window, while EMA assigns exponentially decreasing weights to past observations.",
      "d": "SMA is computationally more efficient than EMA for real-time applications."
    },
    "correct": "c",
    "assignment": 5
  },
  {
    "id": 47,
    "question": "A retailer uses simple exponential smoothing to forecast weekly sales. For the current week, the Forecast was 50 units, but the Actual sales were 55 units. The model has just generated a new Forecast of 51 units for next week. Based on these values, what is the smoothing parameter \u03b1 used in the model?",
    "options": {
      "a": "0.1",
      "b": "0.2",
      "c": "0.5",
      "d": "0.8"
    },
    "correct": "b",
    "assignment": 5
  },
  {
    "id": 48,
    "question": "How can the optimal value of the smoothing parameter (\ud835\udefc ) be selected in Exponential Smoothing?",
    "options": {
      "a": "By randomly selecting a value",
      "b": "By choosing the smallest \u03b1 to maximize smoothing",
      "c": "By minimizing the Mean Squared Error or Root Mean Squared Error",
      "d": "By always setting it to 0.5 for best results"
    },
    "correct": "c",
    "assignment": 5
  },
  {
    "id": 49,
    "question": "What is the primary role of \u03b2 in Holt's Double Exponential Smoothing method?",
    "options": {
      "a": "It determines how much the trend estimate is adjusted based on the most recent change in the smoothed level.",
      "b": "It controls the rate at which the seasonal component is updated based on new data.",
      "c": "It sets the initial trend value at the beginning of the time series.",
      "d": "It determines the weight given to the current observation when updating the overall level of the series."
    },
    "correct": "a",
    "assignment": 5
  },
  {
    "id": 50,
    "question": "A time series of quarterly company profits shows that the profit in Q4 is consistently about 50% higher than the average of the other quarters. As the company grows, the exact amount of this Q4 increase also grows. Which type of seasonality does this pattern suggest?",
    "options": {
      "a": "Multiplicative Seasonality",
      "b": "Cyclical Seasonality",
      "c": "Additive Seasonality",
      "d": "Linear Trend Seasonality"
    },
    "correct": "a",
    "assignment": 5
  },
  {
    "id": 51,
    "question": "In environmental data, why might a drought exhibit persistence?",
    "options": {
      "a": "Purely random fluctuations with no underlying cause.",
      "b": "Interaction between atmospheric patterns and land-surface conditions.",
      "c": "The immediate reversal of weather patterns every year.",
      "d": "A lack of any historical memory in precipitation levels."
    },
    "correct": "b",
    "assignment": 6
  },
  {
    "id": 52,
    "question": "Which of the following scenarios describes an anti-persistent time series?",
    "options": {
      "a": "Daily lottery numbers show no discernible pattern or relationship between one day's numbers and the next.",
      "b": "In a stock index, a day of high volatility is often followed by another day of high volatility.",
      "c": "The price of a heavily traded stock oscillates frequently around a specific average price, with price increases often followed by decreases.",
      "d": "Global average temperatures have shown a consistent upward trend for several decades."
    },
    "correct": "c",
    "assignment": 6
  },
  {
    "id": 53,
    "question": "In finance, what does persistent volatility imply for risk models?",
    "options": {
      "a": "Risk assessment should only focus on the current day's price change.",
      "b": "Volatility will return to zero immediately after a crisis.",
      "c": "Periods of high risk are likely to last, requiring adjustments in hedging strategies.",
      "d": "Option pricing becomes simpler and more predictable."
    },
    "correct": "c",
    "assignment": 6
  },
  {
    "id": 54,
    "question": "What is the key difference between ARMA and ARFIMA models?",
    "options": {
      "a": "ARMA models capture long-term dependence, while ARFIMA models only capture short-term dependence.",
      "b": "ARMA models assume a stationary process with short memory, whereas ARFIMA models allow for long memory.",
      "c": "ARFIMA models are only applicable to non-stationary time series, whereas ARMA models are always stationary.",
      "d": "ARFIMA models are used exclusively for financial data, while ARMA models apply to general time series."
    },
    "correct": "b",
    "assignment": 6
  },
  {
    "id": 55,
    "question": "The fractional differencing parameter d in an ARFIMA model determines the memory of a process. What happens when 0 < d <0.5?",
    "options": {
      "a": "The process exhibits long memory and remains stationary.",
      "b": "The process is non-stationary but mean-reverting.",
      "c": "The process is a standard ARMA process with no long-term dependence.",
      "d": "The process becomes a white noise process."
    },
    "correct": "a",
    "assignment": 6
  },
  {
    "id": 56,
    "question": "A Hurst exponent value of H=0.5 suggests that the time series is:",
    "options": {
      "a": "Mean-reverting or anti-persistent.",
      "b": "A random walk or white noise structure.",
      "c": "Highly persistent with trending behaviour.",
      "d": "Non-stationary with infinite variance."
    },
    "correct": "b",
    "assignment": 6
  },
  {
    "id": 57,
    "question": "What is the primary purpose of the 'Spectral Density' in time series analysis?",
    "options": {
      "a": "To calculate the mean of the series over an infinite time horizon.",
      "b": "To remove all noise from the dataset through a simple linear filter.",
      "c": "To show how the variation in the data is distributed across different frequencies.",
      "d": "To determine the exact date when a future shock will occur."
    },
    "correct": "c",
    "assignment": 6
  },
  {
    "id": 58,
    "question": "Which of the following describes the autocorrelation decay in a long-memory process?",
    "options": {
      "a": "Exponential decay",
      "b": "Linear decay",
      "c": "Hyperbolic decay",
      "d": "Immediate drop to zero"
    },
    "correct": "c",
    "assignment": 6
  },
  {
    "id": 59,
    "question": "What is a limitation of the Geweke and Porter-Hudak (GPH) estimation method?",
    "options": {
      "a": "It requires the data to be non-stationary.",
      "b": "It only works if the Hurst exponent is exactly 0.5.",
      "c": "Sensitivity to the choice of bandwidth in the periodogram.",
      "d": "It requires the data to follow a perfect Gaussian distribution."
    },
    "correct": "c",
    "assignment": 6
  },
  {
    "id": 60,
    "question": "In the given R code, which of the following correctly describes the role of the ur.kpss() function? kpss_test <- ur.kpss(residuals(arfima_model)) summary(kpss_test)",
    "options": {
      "a": "It tests for the presence of an autoregressive component in the ARFIMA model.",
      "b": "It checks whether the residuals of the ARFIMA model follow a normal distribution.",
      "c": "It is used to test for stationarity in the time series data.",
      "d": "It estimates the fractional differencing parameter d in the ARFIMA model."
    },
    "correct": "c",
    "assignment": 6
  },
  {
    "id": 61,
    "question": "What is a primary objective of using multivariate time series analysis?",
    "options": {
      "a": "To improve the accuracy of forecasts by utilizing information from related series.",
      "b": "To isolate each time series from others to ensure independent forecasting.",
      "c": "To convert multiple time series into a single univariate series for simpler modelling.",
      "d": "To prove that all related time series are driven by a single common factor."
    },
    "correct": "a",
    "assignment": 7
  },
  {
    "id": 62,
    "question": "Which of the following is true about the variance-covariance matrix in multivariate time series?",
    "options": {
      "a": "It measures the dispersion and relationships between multiple time series.",
      "b": "It predicts future values of a time series.",
      "c": "It determines whether a time series is stationary.",
      "d": "It removes autocorrelation in time series data."
    },
    "correct": "a",
    "assignment": 7
  },
  {
    "id": 63,
    "question": "For a stationary process, what is the relationship between \u0393(l) and \u0393(\u2212l)?",
    "options": {
      "a": "\u0393(l) = \u2212 \u0393(\u2212l)",
      "b": "\u0393(l) = \u0393 (0)",
      "c": "\u0393(l) = \u0393(\u2212l) \u2032",
      "d": "\u0393(l) = \u0393(\u2212l)"
    },
    "correct": "c",
    "assignment": 7
  },
  {
    "id": 64,
    "question": "Which of the following statements about linear filtering in multivariate time series is correct?",
    "options": {
      "a": "Linear filtering applies only to univariate time series.",
      "b": "It transforms a time series into another series using linear operations.",
      "c": "It eliminates all noise from a time series.",
      "d": "It cannot be applied in financial forecasting."
    },
    "correct": "b",
    "assignment": 7
  },
  {
    "id": 65,
    "question": "The Wold representation expresses a multivariate stationary process as an infinite sum of which type of process?",
    "options": {
      "a": "Moving Average (MA) process.",
      "b": "Random walk process.",
      "c": "Autoregressive (AR) process.",
      "d": "Deterministic trend process."
    },
    "correct": "a",
    "assignment": 7
  },
  {
    "id": 66,
    "question": "For a Vector Moving Average of order 1 (VMA (1)), what is the autocovariance matrix \u0393(l) for any lag l \u2265 2?",
    "options": {
      "a": "It is equal to \u0398\u2081\u03a3\u0398\u2081\u2032.",
      "b": "It decreases exponentially with l.",
      "c": "It is a zero matrix.",
      "d": "It is equal to the variance-covariance matrix \u03a3."
    },
    "correct": "c",
    "assignment": 7
  },
  {
    "id": 67,
    "question": "How is the mean vector \u03bc of a stationary VAR(p) process related to the constant vector \u03b4?",
    "options": {
      "a": "\u03bc = \u03b4 \u00d7 e\u209c",
      "b": "\u03bc = 0 for all processes.",
      "c": "\u03bc = \u03a6\u207b\u00b9(I)\u03b4",
      "d": "\u03bc = \u03b4"
    },
    "correct": "c",
    "assignment": 7
  },
  {
    "id": 68,
    "question": "You estimate the autocovariance matrices \ud835\udee4\u0302(\ud835\udc59) for a stationary bivariate process and find they are significantly different from zero for lags l=0,1,2,3 and appear to decay gradually. For l \u2265 10, they are not significantly different from zero. This pattern is most characteristic of a:",
    "options": {
      "a": "A Vector Autoregressive process of order 1 (VAR (1)).",
      "b": "A Vector Moving Average process of order 1 (VMA (1)).",
      "c": "Vector Autoregressive (VAR) process.",
      "d": "Linearly filtered process with a stable but non-causal filter."
    },
    "correct": "c",
    "assignment": 7
  },
  {
    "id": 69,
    "question": "In supply chain management, VARMA models are helpful for forecasting demand for multiple products that have:",
    "options": {
      "a": "Interdependencies.",
      "b": "No correlation.",
      "c": "Negative time lags.",
      "d": "Infinite supply."
    },
    "correct": "a",
    "assignment": 7
  },
  {
    "id": 70,
    "question": "Why would a hospital use multivariate time series models for resource planning?",
    "options": {
      "a": "To predict patient arrivals while considering correlations between different types of admissions.",
      "b": "To focus only on the history of a single patient's health.",
      "c": "To ensure that all patients arrive at the same time.",
      "d": "To eliminate the need for doctors during peak hours."
    },
    "correct": "a",
    "assignment": 7
  },
  {
    "id": 71,
    "question": "In time series analysis, what defines a process as being I(1)?",
    "options": {
      "a": "The series is weakly stationary in its levels without any transformation.",
      "b": "The series has a deterministic trend that can be removed by subtracting a linear time trend.",
      "c": "The series is a white noise process with zero mean and constant variance.",
      "d": "The series must be differenced once to obtain a stationary I(0) process."
    },
    "correct": "d",
    "assignment": 8
  },
  {
    "id": 72,
    "question": "A researcher observes two independent time series, Xt and Yt, both of which are I(1) processes. Upon regressing Yt on Xt, the output shows a very high R 2 of 0.98 and highly significant t-values, but the Durbin-Watson statistic is 0.2. Which is the most accurate diagnosis of this regression?",
    "options": {
      "a": "It is a spurious regression.",
      "b": "The series are stationary I(0) processes.",
      "c": "The series are cointegrated.",
      "d": "This confirms a strong causal relationship."
    },
    "correct": "a",
    "assignment": 8
  },
  {
    "id": 73,
    "question": "What does it mean when two time series are cointegrated?",
    "options": {
      "a": "They move together in the long run despite short-term deviations.",
      "b": "They have the same variance over time.",
      "c": "They are always positively correlated.",
      "d": "They must be stationary to be related."
    },
    "correct": "a",
    "assignment": 8
  },
  {
    "id": 74,
    "question": "What is the primary purpose of the Johansen test in time series analysis?",
    "options": {
      "a": "To test for stationarity.",
      "b": "To determine the number of cointegrating relationships in a multivariate system.",
      "c": "To check for heteroscedasticity.",
      "d": "To detect autocorrelation."
    },
    "correct": "b",
    "assignment": 8
  },
  {
    "id": 75,
    "question": "According to the Error Correction Model \u2207Y\u209c = \u03b1 (\u03b2X\u209c\u208b\u2081 \u2013 Y\u209c\u208b\u2081) + \u03b3\u2207X\u209c + \u03b5\u209c, what implies that the system corrects back to equilibrium relatively quickly?",
    "options": {
      "a": "A short-term coefficient \u03b3 of 0.",
      "b": "A negative value for the Error Correction Term.",
      "c": "A high value of the Speed of Adjustment parameter \u03b1.",
      "d": "A value of \u03b2 close to 1."
    },
    "correct": "c",
    "assignment": 8
  },
  {
    "id": 76,
    "question": "In finance, how is cointegration typically applied in a 'Pairs Trading' strategy?",
    "options": {
      "a": "Traders use the Engle-Granger test to predict which stock will have a higher dividend yield.",
      "b": "Traders buy two stocks that have the highest positive correlation in their daily returns.",
      "c": "Traders only invest in I(0) stocks to avoid the risk of stochastic trends.",
      "d": "Traders exploit short-term deviations from a long-term stationary relationship between two asset prices."
    },
    "correct": "d",
    "assignment": 8
  },
  {
    "id": 77,
    "question": "What is an advantage of the Auto-Regressive Distributed Lag (ARDL) Bounds Test compared to Engle-Granger Two Step Test?",
    "options": {
      "a": "It does not require the estimation of a regression model.",
      "b": "It is more powerful for determining the direction of Granger causality.",
      "c": "It is only suitable for pairs trading analysis in finance.",
      "d": "It can be applied regardless of whether the variables are I(0), I(1), or a mixture of both."
    },
    "correct": "d",
    "assignment": 8
  },
  {
    "id": 78,
    "question": "If a statistical test concludes that variable X 'Granger-causes' variable Y, what is the correct interpretation?",
    "options": {
      "a": "Variables X and Y must be cointegrated, sharing a common long-run trend.",
      "b": "Changes in variable X directly and physically cause changes to occur in variable Y.",
      "c": "The contemporaneous correlation between X and Y is statistically greater than zero.",
      "d": "The past values of X contain information that helps improve the prediction of Y's future values, beyond using only Y's own past values."
    },
    "correct": "d",
    "assignment": 8
  },
  {
    "id": 79,
    "question": "In the Haugh-Pierce test for causality, what is first done before computing crosscorrelations?",
    "options": {
      "a": "Pre-whitening using ARIMA models.",
      "b": "Applying log transformations.",
      "c": "Using differencing to remove trends.",
      "d": "Performing seasonal adjustment."
    },
    "correct": "a",
    "assignment": 8
  },
  {
    "id": 80,
    "question": "Which criterion does the Hsiao Procedure use to determine the optimal lag structure for causality testing?",
    "options": {
      "a": "Akaike\u2019s Final Prediction Error (FPE).",
      "b": "The p-value of the Durbin-Watson test.",
      "c": "The Adjusted R\u00b2 of the restricted model.",
      "d": "The Trace Statistic."
    },
    "correct": "a",
    "assignment": 8
  },
  {
    "id": 81,
    "question": "In the context of spectral analysis, a time series is decomposed into which types of functions?",
    "options": {
      "a": "Sine and cosine functions.",
      "b": "Logarithmic and exponential functions.",
      "c": "Step and pulse functions.",
      "d": "Linear and quadratic functions."
    },
    "correct": "a",
    "assignment": 9
  },
  {
    "id": 82,
    "question": "What is the difference between the time-domain approach and the frequency-domain approach in spectral analysis?",
    "options": {
      "a": "The time-domain approach regresses on sinusoids, while the frequency-domain approach regresses on past values of the time series.",
      "b": "There is no fundamental difference; they are two terms for the same analytical process.",
      "c": "The time-domain approach is used for stationary processes, while the frequency-domain approach is used exclusively for non-stationary processes.",
      "d": "The time-domain approach considers regression on past values of the time series, while the frequency-domain approach considers regression on sinusoids."
    },
    "correct": "d",
    "assignment": 9
  },
  {
    "id": 83,
    "question": "The Spectral Density Function S(\u03c9), is defined as the Fourier transform of which function?",
    "options": {
      "a": "The cumulative distribution function.",
      "b": "Auto-covariance function, \u03b3(h).",
      "c": "ACF.",
      "d": "The time series, y\u209c."
    },
    "correct": "b",
    "assignment": 9
  },
  {
    "id": 84,
    "question": "In the spectral density function, what do frequencies near \u03c9\u22480 represent?",
    "options": {
      "a": "Rapid fluctuations and noise.",
      "b": "The total length of the time series.",
      "c": "Long-term trends or slow-moving components.",
      "d": "Seasonal patterns occurring every day."
    },
    "correct": "c",
    "assignment": 9
  },
  {
    "id": 85,
    "question": "For an AR (1) process, y\u209c = \u03d5y\u209c\u208b\u2081 + \u03b5\u209c, with \u03d5 being a positive value close to 1, what does the spectral density function typically show?",
    "options": {
      "a": "Dominance of high frequencies (near \u03c9=\u03c0), indicating rapid fluctuations.",
      "b": "A single sharp peak at a non-zero frequency, indicating a perfect cycle.",
      "c": "Dominance of low frequencies (near \u03c9=0), indicating slow-moving behaviour.",
      "d": "A flat spectrum, similar to white noise."
    },
    "correct": "c",
    "assignment": 9
  },
  {
    "id": 86,
    "question": "What is a limitation of the periodogram as an estimator for the spectral density function?",
    "options": {
      "a": "It is a biased estimator, and the bias increases with the sample size T.",
      "b": "It can only be computed for time series that have a known parametric model, like an AR(p).",
      "c": "Its variance does not decrease as the sample size T increases, making it an inconsistent estimator.",
      "d": "It systematically underestimates power at high frequencies, a phenomenon known as spectral compression."
    },
    "correct": "c",
    "assignment": 9
  },
  {
    "id": 87,
    "question": "Which kernel uses triangular weights to smooth the periodogram?",
    "options": {
      "a": "Parzen kernel.",
      "b": "Daniell kernel.",
      "c": "Bartlett kernel.",
      "d": "Gaussian kernel."
    },
    "correct": "c",
    "assignment": 9
  },
  {
    "id": 88,
    "question": "What is the primary advantage of Welch's method over the standard periodogram for spectral density estimation?",
    "options": {
      "a": "It reduces the variance of the estimate by averaging periodograms from overlapping segments.",
      "b": "It provides much higher frequency resolution by using longer segments.",
      "c": "It is a parametric method that guarantees a smooth estimate by fitting an ARMA model.",
      "d": "It completely eliminates spectral leakage without the need for windowing functions."
    },
    "correct": "a",
    "assignment": 9
  },
  {
    "id": 89,
    "question": "When smoothing a periodogram, what is the trade-off associated with choosing a narrower bandwidth for the smoothing kernel?",
    "options": {
      "a": "More bias and lower frequency resolution.",
      "b": "More variance and higher frequency resolution.",
      "c": "Less bias and less variance.",
      "d": "Less variance and lower frequency resolution."
    },
    "correct": "b",
    "assignment": 9
  },
  {
    "id": 90,
    "question": "An economist is studying the relationship between monthly inflation rates (x\u209c) and unemployment rates (y\u209c) to see if cyclical patterns in one series are related to cycles in the other. Which analytical tool would be most appropriate for this investigation?",
    "options": {
      "a": "The auto-covariance function of each series separately.",
      "b": "The periodogram of the sum of the two series, zt=xt+yt",
      "c": "Parametric estimation using an AR (1) model for both series.",
      "d": "The cross-spectrum of the two series, fxy(\u03c9)."
    },
    "correct": "d",
    "assignment": 9
  },
  {
    "id": 91,
    "question": "What does stochastic volatility refer to in time series modelling?",
    "options": {
      "a": "A constant variance across all time periods",
      "b": "Variability in returns that changes over time due to market conditions",
      "c": "A perfectly predictable variance pattern",
      "d": "A variance that follows a simple moving average"
    },
    "correct": "b",
    "assignment": 10
  },
  {
    "id": 92,
    "question": "Which of the following statements best describes the leverage effect?",
    "options": {
      "a": "Volatility and price changes are positively correlated.",
      "b": "Stock price increases lead to higher volatility than stock price decreases",
      "c": "Large price drops have a greater impact on volatility than large price increases.",
      "d": "Volatility remains constant regardless of price changes."
    },
    "correct": "c",
    "assignment": 10
  },
  {
    "id": 93,
    "question": "What is the primary purpose of ARCH models in financial modelling?",
    "options": {
      "a": "To capture time-varying volatility in financial returns",
      "b": "To estimate long-term price trends in a time series",
      "c": "To remove seasonality from financial data",
      "d": "To predict future stock prices accurately"
    },
    "correct": "a",
    "assignment": 10
  },
  {
    "id": 94,
    "question": "What is the primary purpose of the Lagrange Multiplier (LM) test, also known as Engle's ARCH test?",
    "options": {
      "a": "To check if the residuals of a fitted GARCH model follow a normal distribution.",
      "b": "To test for the presence of serial correlation in the mean of a time series.",
      "c": "To detect the presence of conditional heteroskedasticity (ARCH effects) in the residuals of a mean equation.",
      "d": "To determine the optimal order (p, q) for a GARCH model using information criteria."
    },
    "correct": "c",
    "assignment": 10
  },
  {
    "id": 95,
    "question": "How does the GARCH model improve upon the ARCH model?",
    "options": {
      "a": "By adding autoregressive terms to model past variances",
      "b": "By assuming constant variance over time",
      "c": "By removing the need for conditional variance calculations",
      "d": "By ignoring past shocks in predicting future volatility"
    },
    "correct": "a",
    "assignment": 10
  },
  {
    "id": 96,
    "question": "A portfolio manager uses a GARCH model to estimate the maximum potential loss of a portfolio over the next day with a 99% confidence level. This risk management practice is an example of calculating what metric?",
    "options": {
      "a": "Stress Testing",
      "b": "Value-at-Risk (VaR)",
      "c": "Implied Volatility",
      "d": "Historical Volatility"
    },
    "correct": "b",
    "assignment": 10
  },
  {
    "id": 97,
    "question": "Which of the following GARCH extensions is designed to model 'long memory' in volatility, where the influence of past shocks decays very slowly over time?",
    "options": {
      "a": "FIGARCH",
      "b": "GARCH-X",
      "c": "EGARCH",
      "d": "GJR-GARCH"
    },
    "correct": "a",
    "assignment": 10
  },
  {
    "id": 98,
    "question": "You want to model the interconnectedness and co-movements in volatility across a portfolio of several different assets (e.g., stocks, bonds, and commodities). Which class of GARCH models is most suitable?",
    "options": {
      "a": "MGARCH",
      "b": "FIGARCH",
      "c": "APARCH",
      "d": "HARCH"
    },
    "correct": "a",
    "assignment": 10
  },
  {
    "id": 99,
    "question": "An ARMA+GARCH model is a hybrid approach used in time series analysis. What does each component of the model aim to capture?",
    "options": {
      "a": "ARMA models the unconditional mean, and GARCH models the unconditional variance.",
      "b": "ARMA models the conditional variance, and GARCH models the serial correlation in the mean.",
      "c": "ARMA models the leverage effect, and GARCH models the volatility clustering.",
      "d": "ARMA models serial correlation in the mean, and GARCH models time-varying conditional volatility."
    },
    "correct": "d",
    "assignment": 10
  },
  {
    "id": 100,
    "question": "Assume that the volume of a stock can also be used as an important predictor to model its volatility. Which of the following models can be best used in this case?",
    "options": {
      "a": "EGARCH",
      "b": "GARCH (1,1)",
      "c": "EGARCH-X",
      "d": "GJR-GARCH"
    },
    "correct": "c",
    "assignment": 10
  },
  {
    "id": 101,
    "question": "What is a key characteristic of nonlinear time series models?",
    "options": {
      "a": "They always have constant mean and variance.",
      "b": "They exhibit relationships that cannot be captured by linear models.",
      "c": "They do not require any parameter estimation.",
      "d": "They always follow a normal distribution."
    },
    "correct": "b",
    "assignment": 11
  },
  {
    "id": 102,
    "question": "What is the defining characteristic of a Self-Exciting Threshold Autoregressive (SETAR) model?",
    "options": {
      "a": "The transition between regimes is determined by a hidden Markov process.",
      "b": "The regime switches based on a lagged value of the time series itself.",
      "c": "The model uses the momentum, or change in the series, as the threshold variable.",
      "d": "The transition between regimes is governed by a smooth logistic function."
    },
    "correct": "b",
    "assignment": 11
  },
  {
    "id": 103,
    "question": "What differentiates Smooth Transition Autoregressive (STAR) models from TAR(Threshold Autoregressive) model?",
    "options": {
      "a": "STAR models allow for gradual transitions between regimes.",
      "b": "STAR models assume abrupt, instantaneous regime shifts.",
      "c": "STAR models only apply to stationary time series.",
      "d": "STAR models do not require a transition function."
    },
    "correct": "a",
    "assignment": 11
  },
  {
    "id": 104,
    "question": "Which of the following is listed as an advantage of TAR models, particularly when compared to models like neural networks?",
    "options": {
      "a": "Superior forecasting accuracy on all types of complex data.",
      "b": "Higher interpretability due to their piecewise linear nature.",
      "c": "Ability to model an infinite number of regimes without overfitting.",
      "d": "Elimination of the need for stationary data within regimes."
    },
    "correct": "b",
    "assignment": 11
  },
  {
    "id": 105,
    "question": "What is the challenge in 'Threshold Selection' while building both TAR and STAR models?",
    "options": {
      "a": "Ensuring there are enough data points in each regime for reliable estimation.",
      "b": "Choosing between an abrupt or a smooth transition function for the model.",
      "c": "The computationally intensive process of finding the optimal threshold value, \u03b3.",
      "d": "Testing the residuals of the model for autocorrelation and heteroscedasticity."
    },
    "correct": "c",
    "assignment": 11
  },
  {
    "id": 106,
    "question": "You are modelling a system where deviations from a central point like an equilibrium trigger similar dynamics, regardless of whether the deviation is positive or negative. Which transition function would be most appropriate for a STAR model in this case?",
    "options": {
      "a": "A linear transition function.",
      "b": "A logistic transition function.",
      "c": "An exponential transition function.",
      "d": "A step function."
    },
    "correct": "c",
    "assignment": 11
  },
  {
    "id": 107,
    "question": "What is the key feature of Markov Switching Models (MSMs)?",
    "options": {
      "a": "They use a hidden Markov process to model regime shifts probabilistically.",
      "b": "They assume regime changes occur in fixed intervals.",
      "c": "They only work for normally distributed time series.",
      "d": "They rely on linear regression for estimation."
    },
    "correct": "a",
    "assignment": 11
  },
  {
    "id": 108,
    "question": "Which of the following scenarios is best modelled using a MSM rather than a TAR model?",
    "options": {
      "a": "An economy shifting into recession when the unemployment rate crosses a 5% threshold.",
      "b": "A stock market where periods of high and low volatility occur, but the trigger for switching between them is unobservable.",
      "c": "A gradual change in weather patterns as the average global temperature slowly rises.",
      "d": "A machine that operates under different load dynamics when its internal temperature exceeds 100\u00b0C."
    },
    "correct": "b",
    "assignment": 11
  },
  {
    "id": 109,
    "question": "What is the primary function of the Expectation-Maximization (EM) algorithm in the estimation of Markov Switching Models?",
    "options": {
      "a": "To test the final model for residual autocorrelation.",
      "b": "To handle the problem of latent state variables during parameter estimation.",
      "c": "To ensure that the estimated transition probabilities sum to one.",
      "d": "To determine the optimal number of regimes for the model."
    },
    "correct": "b",
    "assignment": 11
  },
  {
    "id": 110,
    "question": "Which of these non-linear models is specifically designed to handle changing variance over time by allowing the variance equation to switch between regimes?",
    "options": {
      "a": "Bilinear Models.",
      "b": "Seasonal SETAR.",
      "c": "Wavelet Transform Models.",
      "d": "Smooth Transition GARCH."
    },
    "correct": "d",
    "assignment": 11
  }
];