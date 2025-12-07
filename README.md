# Seanergie - Seaman Energy Tracking System

A web application for tracking food consumption and energy balance for seamen during races. The system helps monitor if a seaman is in energy deficit or surplus compared to expected consumption.

## Features

- **Food Consumption Tracking**: Register food consumption with pre-registered aliments
- **Aliment Management**: Add and manage aliments with their kcal per 100g values
- **Energy Balance Calculation**: Automatically calculates energy balance based on:
  - Total kcal consumed since race start
  - Expected energy consumption (time elapsed × average consumption rate)
- **Visual Gauge**: Dashboard with a gauge showing energy deficit/surplus status
- **Settings**: Configure race start time and average energy consumption rate
- **Local Time Support**: Uses local time by default, with option for custom date/time

## Installation

### Prerequisites

- Python 3.7 or higher
- pip (Python package manager)

### Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the application:
```bash
python app.py
```

3. Open your browser and navigate to:
```
http://localhost:5001
```

For Raspberry Pi access from other devices on the network:
```
http://<raspberry-pi-ip>:5001
```

## Usage

### Initial Setup

1. **Configure Settings** (`/settings`):
   - Set the race start time
   - Set the average energy consumption (default: 250 kcal/hour)

2. **Add Aliments** (`/aliments`):
   - Add food items with their kcal per 100g values
   - Example: "Banana", 89 kcal/100g

### Daily Use

1. **Register Food Consumption** (`/food`):
   - Select an aliment from the dropdown
   - Enter quantity in grams
   - Optionally set a custom date/time (defaults to current time)
   - Click "Register Consumption"

2. **Monitor Energy Balance** (`/`):
   - View the gauge showing deficit/surplus status
   - Check statistics: total consumed, expected consumption, time elapsed
   - Review recent consumption history

## Project Structure

```
seanergie/
├── app.py                 # Flask application and API
├── requirements.txt       # Python dependencies
├── seanergie.db          # SQLite database (created automatically)
├── templates/            # HTML templates
│   ├── base.html
│   ├── dashboard.html
│   ├── food.html
│   ├── aliments.html
│   └── settings.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        ├── common.js
        ├── dashboard.js
        ├── food.js
        ├── aliments.js
        └── settings.js
```

## Database Schema

- **aliments**: Stores food items with kcal values
- **food_consumption**: Records of food consumption with timestamps
- **race_settings**: Race configuration (start time, consumption rate)

## Notes

- The database is created automatically on first run
- The application runs on all network interfaces (0.0.0.0) for Raspberry Pi access
- The gauge shows balance from -2000 to +2000 kcal range
- Energy balance updates automatically every 30 seconds on the dashboard

## Troubleshooting

- If the application doesn't start, check that port 5001 is not already in use
- On macOS, port 5000 is often used by AirPlay Receiver - the app uses port 5001 to avoid conflicts
- Make sure Python 3.7+ is installed: `python3 --version`
- For Raspberry Pi, ensure the firewall allows connections on port 5001
