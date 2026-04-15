// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

// DOM Elements
const stateInput = document.getElementById('state-input')
const fetchButton = document.getElementById('fetch-alerts')
const alertsDisplay = document.getElementById('alerts-display')
const errorMessage = document.getElementById('error-message')

// Add event listener to the fetch button
fetchButton.addEventListener('click', fetchWeatherAlerts)

/**
 * Fetches weather alerts for the given state abbreviation
 */
async function fetchWeatherAlerts() {
  try {
    const state = stateInput.value.trim()
    
    if (!state) {
      errorMessage.textContent = 'Please enter a state abbreviation'
      errorMessage.classList.remove('hidden')
      return
    }

    // Clear any previous errors
    errorMessage.textContent = ''
    errorMessage.classList.add('hidden')

    // Fetch alerts from the API
    const response = await fetch(weatherApi + state)

    if (!response.ok) {
      throw new Error(`Failed to fetch alerts: ${response.statusText}`)
    }

    const data = await response.json()

    // Display the alerts
    displayAlerts(data)

    // Clear the input field
    stateInput.value = ''
  } catch (error) {
    // Display error message
    errorMessage.textContent = error.message
    errorMessage.classList.remove('hidden')
    alertsDisplay.innerHTML = ''
  }
}

/**
 * Displays the weather alerts on the page
 * @param {object} data - The API response data
 */
function displayAlerts(data) {
  const features = data.features || []
  const title = data.title || 'Weather Alerts'
  
  let html = `<p><strong>${title}: ${features.length}</strong></p>`
  
  if (features.length > 0) {
    html += '<ul>'
    features.forEach(feature => {
      const headline = feature.properties.headline || 'No headline available'
      html += `<li>${headline}</li>`
    })
    html += '</ul>'
  }
  
  alertsDisplay.innerHTML = html
}