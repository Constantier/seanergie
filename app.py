from flask import Flask, render_template, request, jsonify
from datetime import datetime, timedelta
import sqlite3
import os

app = Flask(__name__)
DATABASE = 'seanergie.db'

# Initialize database when app starts (important for production deployments)
init_db()

def get_db():
    """Get database connection"""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize database with tables"""
    conn = get_db()
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    # Aliments table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS aliments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            kcal_per_100g REAL NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Food consumption table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS food_consumption (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            aliment_id INTEGER NOT NULL,
            quantity_g REAL NOT NULL,
            consumption_time TIMESTAMP NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (aliment_id) REFERENCES aliments(id)
        )
    ''')

    # Race settings table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS race_settings (
            id INTEGER PRIMARY KEY,
            race_start_time TIMESTAMP,
            avg_energy_consumption_kcal_per_hour REAL DEFAULT 250,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Insert default settings if not exists
    cursor.execute('SELECT COUNT(*) FROM race_settings')
    if cursor.fetchone()[0] == 0:
        cursor.execute('''
            INSERT INTO race_settings (id, race_start_time, avg_energy_consumption_kcal_per_hour)
            VALUES (1, ?, ?)
        ''', (datetime.now().isoformat(), 250))

    # Insert default aliments (only if they don't exist)
    # This runs every time to ensure aliments are available
    default_aliments = [
            # Barres énergétiques et snacks
            ('Barre énergétique', 450),
            ('Barre protéinée', 400),
            ('Barre de céréales', 380),
            ('Muesli bar', 420),
            ('Biscuits énergétiques', 480),

            # Fruits secs et noix
            ('Amandes', 579),
            ('Noix', 654),
            ('Noisettes', 628),
            ('Raisins secs', 299),
            ('Abricots secs', 241),
            ('Dattes', 282),
            ('Banane séchée', 346),

            # Produits lyophilisés et déshydratés
            ('Repas lyophilisé (moyen)', 350),
            ('Soupe déshydratée', 320),
            ('Pâtes déshydratées', 350),
            ('Riz déshydraté', 360),

            # Conserves
            ('Thon en conserve', 184),
            ('Sardines en conserve', 208),
            ('Maquereau en conserve', 205),
            ('Haricots en conserve', 99),
            ('Lentilles en conserve', 106),

            # Produits laitiers et fromages
            ('Fromage à pâte dure', 350),
            ('Fromage à pâte molle', 300),
            ('Beurre de cacahuète', 588),
            ('Lait en poudre', 496),

            # Pain et céréales
            ('Pain de mie', 265),
            ('Biscottes', 400),
            ('Crackers', 450),
            ('Pain complet', 247),
            ('Riz cuit', 130),
            ('Pâtes cuites', 131),

            # Charcuterie et protéines
            ('Jambon sec', 258),
            ('Saucisson', 301),
            ('Chorizo', 455),
            ('Œufs (moyen)', 155),

            # Boissons énergétiques
            ('Boisson énergétique (poudre)', 380),
            ('Gel énergétique', 250),
            ('Miel', 304),
            ('Confiture', 250),

            # Chocolat et sucreries
            ('Chocolat noir', 546),
            ('Chocolat au lait', 535),
            ('Bonbons énergétiques', 380),

            # Fruits frais (pour les premiers jours)
            ('Banane', 89),
            ('Pomme', 52),
            ('Orange', 47),
            ('Pomme de terre cuite', 87),

            # Autres
            ('Huile d\'olive', 884),
            ('Margarine', 717),
            ('Sucre', 387),
            ('Café instantané', 241),
        ]

    # Use INSERT OR IGNORE to avoid duplicates
    cursor.executemany('''
        INSERT OR IGNORE INTO aliments (name, kcal_per_100g)
        VALUES (?, ?)
    ''', default_aliments)

    conn.commit()
    conn.close()

# Initialize database when module is imported (important for production with gunicorn)
init_db()

@app.route('/')
def index():
    """Main dashboard with gauge"""
    return render_template('dashboard.html')

@app.route('/food')
def food():
    """Food consumption registration page"""
    return render_template('food.html')

@app.route('/aliments')
def aliments():
    """Aliment management page"""
    return render_template('aliments.html')

@app.route('/settings')
def settings():
    """Settings page"""
    return render_template('settings.html')

# API Routes

@app.route('/api/aliments', methods=['GET'])
def get_aliments():
    """Get all aliments"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM aliments ORDER BY name')
    aliments = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return jsonify(aliments)

@app.route('/api/aliments', methods=['POST'])
def create_aliment():
    """Create a new aliment"""
    data = request.json
    name = data.get('name', '').strip()
    kcal_per_100g = data.get('kcal_per_100g')

    if not name:
        return jsonify({'error': 'Name is required'}), 400

    # Convert to float, handling both string and number inputs
    try:
        kcal_per_100g = float(kcal_per_100g)
        if kcal_per_100g < 0:
            return jsonify({'error': 'kcal_per_100g must be positive'}), 400
    except (ValueError, TypeError):
        return jsonify({'error': 'kcal_per_100g must be a valid number'}), 400

    conn = get_db()
    cursor = conn.cursor()
    try:
        cursor.execute('''
            INSERT INTO aliments (name, kcal_per_100g)
            VALUES (?, ?)
        ''', (name, kcal_per_100g))
        conn.commit()
        aliment_id = cursor.lastrowid
        conn.close()
        return jsonify({'id': aliment_id, 'name': name, 'kcal_per_100g': kcal_per_100g}), 201
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({'error': 'Aliment with this name already exists'}), 400
    except Exception as e:
        conn.close()
        return jsonify({'error': f'Database error: {str(e)}'}), 500

@app.route('/api/aliments/<int:aliment_id>', methods=['DELETE'])
def delete_aliment(aliment_id):
    """Delete an aliment"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM aliments WHERE id = ?', (aliment_id,))
    conn.commit()
    deleted = cursor.rowcount > 0
    conn.close()
    if deleted:
        return jsonify({'message': 'Aliment deleted'}), 200
    return jsonify({'error': 'Aliment not found'}), 404

@app.route('/api/aliments/init-defaults', methods=['POST'])
def init_default_aliments():
    """Initialize default aliments (useful for deployment)"""
    default_aliments = [
        # Barres énergétiques et snacks
        ('Barre énergétique', 450),
        ('Barre protéinée', 400),
        ('Barre de céréales', 380),
        ('Muesli bar', 420),
        ('Biscuits énergétiques', 480),

        # Fruits secs et noix
        ('Amandes', 579),
        ('Noix', 654),
        ('Noisettes', 628),
        ('Raisins secs', 299),
        ('Abricots secs', 241),
        ('Dattes', 282),
        ('Banane séchée', 346),

        # Produits lyophilisés et déshydratés
        ('Repas lyophilisé (moyen)', 350),
        ('Soupe déshydratée', 320),
        ('Pâtes déshydratées', 350),
        ('Riz déshydraté', 360),

        # Conserves
        ('Thon en conserve', 184),
        ('Sardines en conserve', 208),
        ('Maquereau en conserve', 205),
        ('Haricots en conserve', 99),
        ('Lentilles en conserve', 106),

        # Produits laitiers et fromages
        ('Fromage à pâte dure', 350),
        ('Fromage à pâte molle', 300),
        ('Beurre de cacahuète', 588),
        ('Lait en poudre', 496),

        # Pain et céréales
        ('Pain de mie', 265),
        ('Biscottes', 400),
        ('Crackers', 450),
        ('Pain complet', 247),
        ('Riz cuit', 130),
        ('Pâtes cuites', 131),

        # Charcuterie et protéines
        ('Jambon sec', 258),
        ('Saucisson', 301),
        ('Chorizo', 455),
        ('Œufs (moyen)', 155),

        # Boissons énergétiques
        ('Boisson énergétique (poudre)', 380),
        ('Gel énergétique', 250),
        ('Miel', 304),
        ('Confiture', 250),

        # Chocolat et sucreries
        ('Chocolat noir', 546),
        ('Chocolat au lait', 535),
        ('Bonbons énergétiques', 380),

        # Fruits frais (pour les premiers jours)
        ('Banane', 89),
        ('Pomme', 52),
        ('Orange', 47),
        ('Pomme de terre cuite', 87),

        # Autres
        ('Huile d\'olive', 884),
        ('Margarine', 717),
        ('Sucre', 387),
        ('Café instantané', 241),
    ]

    conn = get_db()
    cursor = conn.cursor()
    inserted = 0
    for name, kcal in default_aliments:
        try:
            cursor.execute('''
                INSERT OR IGNORE INTO aliments (name, kcal_per_100g)
                VALUES (?, ?)
            ''', (name, kcal))
            if cursor.rowcount > 0:
                inserted += 1
        except Exception as e:
            print(f"Error inserting {name}: {e}")
    conn.commit()
    conn.close()
    return jsonify({'message': f'{inserted} aliments ajoutés'}), 200

@app.route('/api/consumption', methods=['GET'])
def get_consumption():
    """Get all food consumption records"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
        SELECT fc.*, a.name as aliment_name, a.kcal_per_100g
        FROM food_consumption fc
        JOIN aliments a ON fc.aliment_id = a.id
        ORDER BY fc.consumption_time DESC
    ''')
    records = []
    for row in cursor.fetchall():
        record = dict(row)
        record['total_kcal'] = (record['quantity_g'] / 100) * record['kcal_per_100g']
        records.append(record)
    conn.close()
    return jsonify(records)

@app.route('/api/consumption', methods=['POST'])
def create_consumption():
    """Create a new food consumption record"""
    data = request.json
    aliment_id = data.get('aliment_id')
    quantity_g = data.get('quantity_g')
    consumption_time = data.get('consumption_time')

    if not aliment_id or not quantity_g:
        return jsonify({'error': 'aliment_id and quantity_g are required'}), 400

    # Use provided time or current time
    if consumption_time:
        try:
            # Handle ISO format with or without timezone
            if 'Z' in consumption_time:
                consumption_time = datetime.fromisoformat(consumption_time.replace('Z', '+00:00'))
            elif '+' in consumption_time or consumption_time.count('-') > 2:
                consumption_time = datetime.fromisoformat(consumption_time)
            else:
                # Local datetime without timezone
                consumption_time = datetime.fromisoformat(consumption_time)
            # Convert to naive datetime if timezone-aware
            if consumption_time.tzinfo is not None:
                consumption_time = consumption_time.replace(tzinfo=None)
        except:
            consumption_time = datetime.now()
    else:
        consumption_time = datetime.now()

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO food_consumption (aliment_id, quantity_g, consumption_time)
        VALUES (?, ?, ?)
    ''', (aliment_id, quantity_g, consumption_time.isoformat()))
    conn.commit()
    consumption_id = cursor.lastrowid
    conn.close()
    return jsonify({'id': consumption_id}), 201

@app.route('/api/consumption/<int:consumption_id>', methods=['DELETE'])
def delete_consumption(consumption_id):
    """Delete a consumption record"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM food_consumption WHERE id = ?', (consumption_id,))
    conn.commit()
    deleted = cursor.rowcount > 0
    conn.close()
    if deleted:
        return jsonify({'message': 'Consumption record deleted'}), 200
    return jsonify({'error': 'Consumption record not found'}), 404

@app.route('/api/settings', methods=['GET'])
def get_settings():
    """Get race settings"""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM race_settings WHERE id = 1')
    row = cursor.fetchone()
    conn.close()
    if row:
        return jsonify(dict(row))
    return jsonify({'error': 'Settings not found'}), 404

@app.route('/api/settings', methods=['PUT'])
def update_settings():
    """Update race settings"""
    data = request.json
    race_start_time = data.get('race_start_time')
    avg_energy_consumption_kcal_per_hour = data.get('avg_energy_consumption_kcal_per_hour')

    conn = get_db()
    cursor = conn.cursor()

    if race_start_time:
        try:
            # Handle ISO format with or without timezone
            if 'Z' in race_start_time:
                race_start_time = datetime.fromisoformat(race_start_time.replace('Z', '+00:00'))
            elif '+' in race_start_time or race_start_time.count('-') > 2:
                race_start_time = datetime.fromisoformat(race_start_time)
            else:
                # Local datetime without timezone
                race_start_time = datetime.fromisoformat(race_start_time)
            # Convert to naive datetime if timezone-aware
            if race_start_time.tzinfo is not None:
                race_start_time = race_start_time.replace(tzinfo=None)
        except Exception as e:
            return jsonify({'error': f'Invalid race_start_time format: {str(e)}'}), 400

    cursor.execute('''
        UPDATE race_settings
        SET race_start_time = COALESCE(?, race_start_time),
            avg_energy_consumption_kcal_per_hour = COALESCE(?, avg_energy_consumption_kcal_per_hour),
            updated_at = CURRENT_TIMESTAMP
        WHERE id = 1
    ''', (race_start_time.isoformat() if race_start_time else None, avg_energy_consumption_kcal_per_hour))
    conn.commit()
    conn.close()
    return jsonify({'message': 'Settings updated'}), 200

@app.route('/api/energy-balance', methods=['GET'])
def get_energy_balance():
    """Calculate and return energy balance"""
    conn = get_db()
    cursor = conn.cursor()

    # Get settings
    cursor.execute('SELECT * FROM race_settings WHERE id = 1')
    settings_row = cursor.fetchone()
    if not settings_row:
        conn.close()
        return jsonify({'error': 'Settings not found'}), 404

    settings = dict(settings_row)
    race_start_time_str = settings.get('race_start_time')
    avg_consumption = settings.get('avg_energy_consumption_kcal_per_hour', 250)

    if not race_start_time_str:
        conn.close()
        return jsonify({'error': 'Race start time not set'}), 400

    try:
        race_start_time = datetime.fromisoformat(race_start_time_str)
        # Convert to naive datetime if timezone-aware
        if race_start_time.tzinfo is not None:
            race_start_time = race_start_time.replace(tzinfo=None)
    except:
        conn.close()
        return jsonify({'error': 'Invalid race start time format'}), 400

    # Calculate total kcal consumed
    cursor.execute('''
        SELECT SUM((fc.quantity_g / 100) * a.kcal_per_100g) as total_kcal
        FROM food_consumption fc
        JOIN aliments a ON fc.aliment_id = a.id
        WHERE datetime(fc.consumption_time) >= datetime(?)
    ''', (race_start_time.isoformat(),))
    result = cursor.fetchone()
    total_kcal_consumed = result[0] if result[0] else 0

    # Calculate time elapsed
    now = datetime.now()  # This is naive (no timezone)
    if now < race_start_time:
        time_elapsed_hours = 0
    else:
        time_elapsed_hours = (now - race_start_time).total_seconds() / 3600

    # Calculate expected energy consumption
    expected_consumption = time_elapsed_hours * avg_consumption

    # Calculate balance (positive = surplus, negative = deficit)
    balance = total_kcal_consumed - expected_consumption

    conn.close()

    return jsonify({
        'total_kcal_consumed': round(total_kcal_consumed, 2),
        'expected_consumption': round(expected_consumption, 2),
        'balance': round(balance, 2),
        'time_elapsed_hours': round(time_elapsed_hours, 2),
        'race_start_time': race_start_time_str,
        'avg_consumption_per_hour': avg_consumption
    })

if __name__ == '__main__':
    # Database already initialized at module level
    # Use PORT environment variable if available (for cloud deployment)
    port = int(os.environ.get('PORT', 5001))
    debug = os.environ.get('FLASK_ENV') == 'development'
    app.run(host='0.0.0.0', port=port, debug=debug)
