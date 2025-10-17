import tkinter as tk
from tkinter import ttk, messagebox
import requests
from PIL import Image, ImageTk
from io import BytesIO

# You need to get your own API key from OpenWeatherMap to run this.
API_KEY = "YOUR_OPENWEATHERMAP_API_KEY"

# Mapping of Indian states to a major city for weather data fetching
STATE_CITY_MAP = {
    "Andhra Pradesh": "Hyderabad",
    "Arunachal Pradesh": "Itanagar",
    "Assam": "Guwahati",
    "Bihar": "Patna",
    "Chhattisgarh": "Raipur",
    "Delhi": "New Delhi",
    "Goa": "Panaji",
    "Gujarat": "Ahmedabad",
    "Haryana": "Chandigarh",
    "Himachal Pradesh": "Shimla",
    "Jharkhand": "Ranchi",
    "Karnataka": "Bengaluru",
    "Kerala": "Thiruvananthapuram",
    "Madhya Pradesh": "Bhopal",
    "Maharashtra": "Mumbai",
    "Manipur": "Imphal",
    "Meghalaya": "Shillong",
    "Mizoram": "Aizawl",
    "Nagaland": "Kohima",
    "Odisha": "Bhubaneswar",
    "Punjab": "Chandigarh",
    "Rajasthan": "Jaipur",
    "Sikkim": "Gangtok",
    "Tamil Nadu": "Chennai",
    "Telangana": "Hyderabad",
    "Tripura": "Agartala",
    "Uttar Pradesh": "Lucknow",
    "Uttarakhand": "Dehradun",
    "West Bengal": "Kolkata",
}

# Weather icon emoji mapping based on weather condition keywords
WEATHER_EMOJI_MAP = {
    "clear": "☀️",
    "cloud": "☁️",
    "rain": "🌧️",
    "storm": "⛈️",
    "snow": "❄️",
    "fog": "🌫️",
    "haze": "🌫️",
    "drizzle": "🌦️",
    "thunder": "🌩️",
    "cold": "🥶",
    "hot": "🔥"
}

class WeatherApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Indian States Weather App")
        self.root.geometry("450x550")
        self.root.resizable(False, False)
        self.root.configure(bg="#e0f7fa")  # light cyan background

        self.setup_gui()

    def setup_gui(self):
        # Title frame with logo and title text
        title_frame = tk.Frame(self.root, bg="#00796b", height=80)
        title_frame.pack(fill='x')

        # Load logo image from URL and resize
        try:
            logo_url = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Weather-icon.png/1024px-Weather-icon.png"
            response = requests.get(logo_url)
            logo_img = Image.open(BytesIO(response.content))
            logo_img = logo_img.resize((60, 60), Image.ANTIALIAS)
            self.logo_photo = ImageTk.PhotoImage(logo_img)
            logo_label = tk.Label(title_frame, image=self.logo_photo, bg="#00796b")
            logo_label.pack(side='left', padx=10, pady=10)
        except Exception:
            # If loading fails, just show text
            logo_label = tk.Label(title_frame, text="🌤️", font=("Helvetica", 32), bg="#00796b", fg="white")
            logo_label.pack(side='left', padx=15, pady=10)

        title_label = tk.Label(title_frame, text="Indian States Weather", font=("Helvetica", 22, "bold"), fg="white", bg="#00796b")
        title_label.pack(side='left', padx=10)

        # Instruction Label
        instruction = tk.Label(self.root, text="Select an Indian state from the dropdown below:", font=("Helvetica", 13), bg="#e0f7fa")
        instruction.pack(pady=(20,5))

        # Combobox for Indian states
        self.state_var = tk.StringVar()
        self.state_combobox = ttk.Combobox(self.root, textvariable=self.state_var, values=sorted(STATE_CITY_MAP.keys()), state="readonly", font=("Helvetica", 12))
        self.state_combobox.pack(pady=10)
        self.state_combobox.bind("<<ComboboxSelected>>", self.get_weather)

        # Frame to show weather info
        self.weather_frame = tk.Frame(self.root, bg="#b2dfdb", bd=2, relief="groove")
        self.weather_frame.pack(pady=20, padx=25, fill='both', expand=True)

        # Inside weather frame placeholders
        self.weather_icon_label = tk.Label(self.weather_frame, text="", font=("Helvetica", 75), bg="#b2dfdb")
        self.weather_icon_label.pack(pady=(20,0))

        self.weather_info_label = tk.Label(self.weather_frame, text="", font=("Helvetica", 14), bg="#b2dfdb", justify="center")
        self.weather_info_label.pack(pady=20, padx=10)

        # Footer label
        footer = tk.Label(self.root, text="Powered by OpenWeatherMap API", font=("Helvetica", 8), bg="#e0f7fa", fg="gray")
        footer.pack(side='bottom', pady=10)        

    def get_weather(self, event=None):
        state = self.state_var.get()
        if not state or state not in STATE_CITY_MAP:
            messagebox.showerror("Error", "Please select a valid state")
            return
        
        city = STATE_CITY_MAP[state]
        weather_data = self.fetch_weather(city)
        if weather_data:
            self.display_weather(weather_data)
        else:
            messagebox.showerror("Error", "Could not fetch weather data. Please try again later.")

    def fetch_weather(self, city):
        """Fetch weather data from OpenWeatherMap API for a city"""
        url = f"https://api.openweathermap.org/data/2.5/weather?q={city},IN&appid={API_KEY}&units=metric"
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            data = response.json()
            if data.get("cod") != 200:
                return None
            return data
        except requests.RequestException:
            return None

    def display_weather(self, data):
        """Display weather information with relevant icon"""
        weather = data['weather'][0]
        main_condition = weather['main'].lower()
        description = weather['description'].capitalize()
        temp = data['main']['temp']
        feels_like = data['main']['feels_like']
        humidity = data['main']['humidity']
        wind_speed = data['wind']['speed']
        city_name = data['name']

        # Decide emoji icon based on weather condition keywords
        icon_emoji = "🌈"  # default icon
        for key in WEATHER_EMOJI_MAP:
            if key in main_condition or key in description.lower():
                icon_emoji = WEATHER_EMOJI_MAP[key]
                break

        # If temperature very hot or cold, override
        if temp >= 35:
            icon_emoji = WEATHER_EMOJI_MAP["hot"]
        elif temp <= 10:
            icon_emoji = WEATHER_EMOJI_MAP["cold"]

        # Update icon label
        self.weather_icon_label.config(text=icon_emoji)

        # Prepare info text
        info_text = (
            f"Weather in {city_name}\n"
            f"{description}\n\n"
            f"Temperature: {temp}°C\n"
            f"Feels Like: {feels_like}°C\n"
            f"Humidity: {humidity}%\n"
            f"Wind Speed: {wind_speed} m/s\n"
        )
        self.weather_info_label.config(text=info_text)


if __name__ == "__main__":
    root = tk.Tk()
    app = WeatherApp(root)
    root.mainloop()

