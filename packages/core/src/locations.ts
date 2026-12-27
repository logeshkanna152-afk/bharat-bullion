import type { CityInfo, StateInfo } from './types';

export const INDIAN_STATES: StateInfo[] = [
  { slug: 'andhra-pradesh', name: 'Andhra Pradesh', code: 'AP', isUnionTerritory: false, capitalCitySlug: 'visakhapatnam', goldSpreadPer10gInr: 450, silverSpreadPerKgInr: 3200, platinumSpreadPer10gInr: 220 },
  { slug: 'arunachal-pradesh', name: 'Arunachal Pradesh', code: 'AR', isUnionTerritory: false, capitalCitySlug: 'itanagar', goldSpreadPer10gInr: 680, silverSpreadPerKgInr: 3900, platinumSpreadPer10gInr: 360 },
  { slug: 'assam', name: 'Assam', code: 'AS', isUnionTerritory: false, capitalCitySlug: 'guwahati', goldSpreadPer10gInr: 520, silverSpreadPerKgInr: 3100, platinumSpreadPer10gInr: 280 },
  { slug: 'bihar', name: 'Bihar', code: 'BR', isUnionTerritory: false, capitalCitySlug: 'patna', goldSpreadPer10gInr: 380, silverSpreadPerKgInr: 2100, platinumSpreadPer10gInr: 200 },
  { slug: 'chhattisgarh', name: 'Chhattisgarh', code: 'CG', isUnionTerritory: false, capitalCitySlug: 'raipur', goldSpreadPer10gInr: 350, silverSpreadPerKgInr: 1900, platinumSpreadPer10gInr: 190 },
  { slug: 'goa', name: 'Goa', code: 'GA', isUnionTerritory: false, capitalCitySlug: 'panaji', goldSpreadPer10gInr: 260, silverSpreadPerKgInr: 1500, platinumSpreadPer10gInr: 140 },
  { slug: 'gujarat', name: 'Gujarat', code: 'GJ', isUnionTerritory: false, capitalCitySlug: 'ahmedabad', goldSpreadPer10gInr: 140, silverSpreadPerKgInr: 900, platinumSpreadPer10gInr: 100 },
  { slug: 'haryana', name: 'Haryana', code: 'HR', isUnionTerritory: false, capitalCitySlug: 'gurugram', goldSpreadPer10gInr: 210, silverSpreadPerKgInr: 1300, platinumSpreadPer10gInr: 150 },
  { slug: 'himachal-pradesh', name: 'Himachal Pradesh', code: 'HP', isUnionTerritory: false, capitalCitySlug: 'shimla', goldSpreadPer10gInr: 410, silverSpreadPerKgInr: 2400, platinumSpreadPer10gInr: 240 },
  { slug: 'jharkhand', name: 'Jharkhand', code: 'JH', isUnionTerritory: false, capitalCitySlug: 'ranchi', goldSpreadPer10gInr: 390, silverSpreadPerKgInr: 2100, platinumSpreadPer10gInr: 210 },
  { slug: 'karnataka', name: 'Karnataka', code: 'KA', isUnionTerritory: false, capitalCitySlug: 'bengaluru', goldSpreadPer10gInr: 320, silverSpreadPerKgInr: 2600, platinumSpreadPer10gInr: 180 },
  { slug: 'kerala', name: 'Kerala', code: 'KL', isUnionTerritory: false, capitalCitySlug: 'kochi', goldSpreadPer10gInr: 560, silverSpreadPerKgInr: 3500, platinumSpreadPer10gInr: 260 },
  { slug: 'madhya-pradesh', name: 'Madhya Pradesh', code: 'MP', isUnionTerritory: false, capitalCitySlug: 'indore', goldSpreadPer10gInr: 240, silverSpreadPerKgInr: 1400, platinumSpreadPer10gInr: 150 },
  { slug: 'maharashtra', name: 'Maharashtra', code: 'MH', isUnionTerritory: false, capitalCitySlug: 'mumbai', goldSpreadPer10gInr: 120, silverSpreadPerKgInr: 800, platinumSpreadPer10gInr: 90 },
  { slug: 'manipur', name: 'Manipur', code: 'MN', isUnionTerritory: false, capitalCitySlug: 'imphal', goldSpreadPer10gInr: 650, silverSpreadPerKgInr: 3800, platinumSpreadPer10gInr: 350 },
  { slug: 'meghalaya', name: 'Meghalaya', code: 'ML', isUnionTerritory: false, capitalCitySlug: 'shillong', goldSpreadPer10gInr: 610, silverSpreadPerKgInr: 3600, platinumSpreadPer10gInr: 330 },
  { slug: 'mizoram', name: 'Mizoram', code: 'MZ', isUnionTerritory: false, capitalCitySlug: 'aizawl', goldSpreadPer10gInr: 670, silverSpreadPerKgInr: 3900, platinumSpreadPer10gInr: 360 },
  { slug: 'nagaland', name: 'Nagaland', code: 'NL', isUnionTerritory: false, capitalCitySlug: 'kohima', goldSpreadPer10gInr: 660, silverSpreadPerKgInr: 3850, platinumSpreadPer10gInr: 350 },
  { slug: 'odisha', name: 'Odisha', code: 'OD', isUnionTerritory: false, capitalCitySlug: 'bhubaneswar', goldSpreadPer10gInr: 340, silverSpreadPerKgInr: 2200, platinumSpreadPer10gInr: 200 },
  { slug: 'punjab', name: 'Punjab', code: 'PB', isUnionTerritory: false, capitalCitySlug: 'ludhiana', goldSpreadPer10gInr: 290, silverSpreadPerKgInr: 1700, platinumSpreadPer10gInr: 170 },
  { slug: 'rajasthan', name: 'Rajasthan', code: 'RJ', isUnionTerritory: false, capitalCitySlug: 'jaipur', goldSpreadPer10gInr: 230, silverSpreadPerKgInr: 1350, platinumSpreadPer10gInr: 140 },
  { slug: 'sikkim', name: 'Sikkim', code: 'SK', isUnionTerritory: false, capitalCitySlug: 'gangtok', goldSpreadPer10gInr: 590, silverSpreadPerKgInr: 3400, platinumSpreadPer10gInr: 320 },
  { slug: 'tamil-nadu', name: 'Tamil Nadu', code: 'TN', isUnionTerritory: false, capitalCitySlug: 'chennai', goldSpreadPer10gInr: 1915, silverSpreadPerKgInr: 16330, platinumSpreadPer10gInr: 290 },
  { slug: 'telangana', name: 'Telangana', code: 'TS', isUnionTerritory: false, capitalCitySlug: 'hyderabad', goldSpreadPer10gInr: 340, silverSpreadPerKgInr: 3100, platinumSpreadPer10gInr: 190 },
  { slug: 'tripura', name: 'Tripura', code: 'TR', isUnionTerritory: false, capitalCitySlug: 'agartala', goldSpreadPer10gInr: 620, silverSpreadPerKgInr: 3700, platinumSpreadPer10gInr: 340 },
  { slug: 'uttar-pradesh', name: 'Uttar Pradesh', code: 'UP', isUnionTerritory: false, capitalCitySlug: 'lucknow', goldSpreadPer10gInr: 280, silverSpreadPerKgInr: 1650, platinumSpreadPer10gInr: 170 },
  { slug: 'uttarakhand', name: 'Uttarakhand', code: 'UK', isUnionTerritory: false, capitalCitySlug: 'dehradun', goldSpreadPer10gInr: 360, silverSpreadPerKgInr: 2100, platinumSpreadPer10gInr: 210 },
  { slug: 'west-bengal', name: 'West Bengal', code: 'WB', isUnionTerritory: false, capitalCitySlug: 'kolkata', goldSpreadPer10gInr: 190, silverSpreadPerKgInr: 1200, platinumSpreadPer10gInr: 130 },
  // 8 Union Territories
  { slug: 'andaman-and-nicobar-islands', name: 'Andaman & Nicobar Islands', code: 'AN', isUnionTerritory: true, capitalCitySlug: 'port-blair', goldSpreadPer10gInr: 740, silverSpreadPerKgInr: 4400, platinumSpreadPer10gInr: 400 },
  { slug: 'chandigarh', name: 'Chandigarh', code: 'CH', isUnionTerritory: true, capitalCitySlug: 'chandigarh', goldSpreadPer10gInr: 270, silverSpreadPerKgInr: 1600, platinumSpreadPer10gInr: 160 },
  { slug: 'dadra-and-nagar-haveli-and-daman-and-diu', name: 'Dadra & Nagar Haveli and Daman & Diu', code: 'DN', isUnionTerritory: true, capitalCitySlug: 'daman', goldSpreadPer10gInr: 220, silverSpreadPerKgInr: 1300, platinumSpreadPer10gInr: 140 },
  { slug: 'delhi', name: 'Delhi (NCT)', code: 'DL', isUnionTerritory: true, capitalCitySlug: 'new-delhi', goldSpreadPer10gInr: 210, silverSpreadPerKgInr: 1150, platinumSpreadPer10gInr: 130 },
  { slug: 'jammu-and-kashmir', name: 'Jammu & Kashmir', code: 'JK', isUnionTerritory: true, capitalCitySlug: 'srinagar', goldSpreadPer10gInr: 490, silverSpreadPerKgInr: 2800, platinumSpreadPer10gInr: 280 },
  { slug: 'ladakh', name: 'Ladakh', code: 'LA', isUnionTerritory: true, capitalCitySlug: 'leh', goldSpreadPer10gInr: 720, silverSpreadPerKgInr: 4200, platinumSpreadPer10gInr: 390 },
  { slug: 'lakshadweep', name: 'Lakshadweep', code: 'LD', isUnionTerritory: true, capitalCitySlug: 'kavaratti', goldSpreadPer10gInr: 760, silverSpreadPerKgInr: 4500, platinumSpreadPer10gInr: 410 },
  { slug: 'puducherry', name: 'Puducherry', code: 'PY', isUnionTerritory: true, capitalCitySlug: 'puducherry', goldSpreadPer10gInr: 560, silverSpreadPerKgInr: 3750, platinumSpreadPer10gInr: 280 },
];

export const INDIAN_CITIES: CityInfo[] = [
  // Maharashtra
  { slug: 'mumbai', name: 'Mumbai', stateSlug: 'maharashtra', lat: 19.076, lng: 72.8777, goldSpreadPer10gInr: 100, silverSpreadPerKgInr: 750, platinumSpreadPer10gInr: 80, isMetro: true },
  { slug: 'pune', name: 'Pune', stateSlug: 'maharashtra', lat: 18.5204, lng: 73.8567, goldSpreadPer10gInr: 140, silverSpreadPerKgInr: 900, platinumSpreadPer10gInr: 100, isMetro: true },
  { slug: 'nagpur', name: 'Nagpur', stateSlug: 'maharashtra', lat: 21.1458, lng: 79.0882, goldSpreadPer10gInr: 180, silverSpreadPerKgInr: 1100, platinumSpreadPer10gInr: 120 },
  { slug: 'nashik', name: 'Nashik', stateSlug: 'maharashtra', lat: 19.9975, lng: 73.7898, goldSpreadPer10gInr: 170, silverSpreadPerKgInr: 1050, platinumSpreadPer10gInr: 110 },
  { slug: 'aurangabad', name: 'Chhatrapati Sambhajinagar', stateSlug: 'maharashtra', lat: 19.8762, lng: 75.3433, goldSpreadPer10gInr: 200, silverSpreadPerKgInr: 1200, platinumSpreadPer10gInr: 130 },
  { slug: 'thane', name: 'Thane', stateSlug: 'maharashtra', lat: 19.2183, lng: 72.9781, goldSpreadPer10gInr: 110, silverSpreadPerKgInr: 800, platinumSpreadPer10gInr: 85 },
  // Delhi NCR & Haryana & UP
  { slug: 'new-delhi', name: 'New Delhi', stateSlug: 'delhi', lat: 28.6139, lng: 77.209, goldSpreadPer10gInr: 210, silverSpreadPerKgInr: 1150, platinumSpreadPer10gInr: 130, isMetro: true },
  { slug: 'gurugram', name: 'Gurugram', stateSlug: 'haryana', lat: 28.4595, lng: 77.0266, goldSpreadPer10gInr: 210, silverSpreadPerKgInr: 1200, platinumSpreadPer10gInr: 140 },
  { slug: 'faridabad', name: 'Faridabad', stateSlug: 'haryana', lat: 28.4089, lng: 77.3178, goldSpreadPer10gInr: 220, silverSpreadPerKgInr: 1250, platinumSpreadPer10gInr: 145 },
  { slug: 'hisar', name: 'Hisar', stateSlug: 'haryana', lat: 29.1492, lng: 75.7217, goldSpreadPer10gInr: 260, silverSpreadPerKgInr: 1450, platinumSpreadPer10gInr: 160 },
  { slug: 'ambala', name: 'Ambala', stateSlug: 'haryana', lat: 30.3782, lng: 76.7767, goldSpreadPer10gInr: 250, silverSpreadPerKgInr: 1400, platinumSpreadPer10gInr: 155 },
  // Tamil Nadu
  { slug: 'chennai', name: 'Chennai', stateSlug: 'tamil-nadu', lat: 13.0827, lng: 80.2707, goldSpreadPer10gInr: 1915, silverSpreadPerKgInr: 16330, platinumSpreadPer10gInr: 290, isMetro: true },
  { slug: 'coimbatore', name: 'Coimbatore', stateSlug: 'tamil-nadu', lat: 11.0168, lng: 76.9558, goldSpreadPer10gInr: 1890, silverSpreadPerKgInr: 16250, platinumSpreadPer10gInr: 280 },
  { slug: 'madurai', name: 'Madurai', stateSlug: 'tamil-nadu', lat: 9.9252, lng: 78.1198, goldSpreadPer10gInr: 1915, silverSpreadPerKgInr: 16330, platinumSpreadPer10gInr: 295 },
  { slug: 'tiruchirappalli', name: 'Tiruchirappalli', stateSlug: 'tamil-nadu', lat: 10.7905, lng: 78.7047, goldSpreadPer10gInr: 1910, silverSpreadPerKgInr: 16300, platinumSpreadPer10gInr: 290 },
  { slug: 'salem', name: 'Salem', stateSlug: 'tamil-nadu', lat: 11.6643, lng: 78.146, goldSpreadPer10gInr: 1900, silverSpreadPerKgInr: 16280, platinumSpreadPer10gInr: 285 },
  { slug: 'tirunelveli', name: 'Tirunelveli', stateSlug: 'tamil-nadu', lat: 8.7139, lng: 77.7567, goldSpreadPer10gInr: 1925, silverSpreadPerKgInr: 16400, platinumSpreadPer10gInr: 300 },
  // Karnataka
  { slug: 'bengaluru', name: 'Bengaluru', stateSlug: 'karnataka', lat: 12.9716, lng: 77.5946, goldSpreadPer10gInr: 320, silverSpreadPerKgInr: 2600, platinumSpreadPer10gInr: 180, isMetro: true },
  { slug: 'mysuru', name: 'Mysuru', stateSlug: 'karnataka', lat: 12.2958, lng: 76.6394, goldSpreadPer10gInr: 340, silverSpreadPerKgInr: 2700, platinumSpreadPer10gInr: 190 },
  { slug: 'mangaluru', name: 'Mangaluru', stateSlug: 'karnataka', lat: 12.9141, lng: 74.856, goldSpreadPer10gInr: 350, silverSpreadPerKgInr: 2750, platinumSpreadPer10gInr: 195 },
  { slug: 'hubballi', name: 'Hubballi-Dharwad', stateSlug: 'karnataka', lat: 15.3647, lng: 75.124, goldSpreadPer10gInr: 360, silverSpreadPerKgInr: 2800, platinumSpreadPer10gInr: 200 },
  // Telangana & Andhra Pradesh
  { slug: 'hyderabad', name: 'Hyderabad', stateSlug: 'telangana', lat: 17.385, lng: 78.4867, goldSpreadPer10gInr: 340, silverSpreadPerKgInr: 3100, platinumSpreadPer10gInr: 190, isMetro: true },
  { slug: 'warangal', name: 'Warangal', stateSlug: 'telangana', lat: 17.9689, lng: 79.5941, goldSpreadPer10gInr: 370, silverSpreadPerKgInr: 3200, platinumSpreadPer10gInr: 210 },
  { slug: 'nizamabad', name: 'Nizamabad', stateSlug: 'telangana', lat: 18.6725, lng: 78.0941, goldSpreadPer10gInr: 380, silverSpreadPerKgInr: 3250, platinumSpreadPer10gInr: 215 },
  { slug: 'visakhapatnam', name: 'Visakhapatnam', stateSlug: 'andhra-pradesh', lat: 17.6868, lng: 83.2185, goldSpreadPer10gInr: 450, silverSpreadPerKgInr: 3200, platinumSpreadPer10gInr: 220 },
  { slug: 'vijayawada', name: 'Vijayawada', stateSlug: 'andhra-pradesh', lat: 16.5062, lng: 80.648, goldSpreadPer10gInr: 440, silverSpreadPerKgInr: 3150, platinumSpreadPer10gInr: 215 },
  { slug: 'tirupati', name: 'Tirupati', stateSlug: 'andhra-pradesh', lat: 13.6288, lng: 79.4192, goldSpreadPer10gInr: 470, silverSpreadPerKgInr: 3300, platinumSpreadPer10gInr: 230 },
  { slug: 'guntur', name: 'Guntur', stateSlug: 'andhra-pradesh', lat: 16.3067, lng: 80.4365, goldSpreadPer10gInr: 455, silverSpreadPerKgInr: 3220, platinumSpreadPer10gInr: 220 },
  // Kerala
  { slug: 'kochi', name: 'Kochi', stateSlug: 'kerala', lat: 9.9312, lng: 76.2673, goldSpreadPer10gInr: 550, silverSpreadPerKgInr: 3500, platinumSpreadPer10gInr: 260, isMetro: true },
  { slug: 'thiruvananthapuram', name: 'Thiruvananthapuram', stateSlug: 'kerala', lat: 8.5241, lng: 76.9366, goldSpreadPer10gInr: 570, silverSpreadPerKgInr: 3600, platinumSpreadPer10gInr: 270 },
  { slug: 'kozhikode', name: 'Kozhikode', stateSlug: 'kerala', lat: 11.2588, lng: 75.7804, goldSpreadPer10gInr: 560, silverSpreadPerKgInr: 3550, platinumSpreadPer10gInr: 265 },
  { slug: 'thrissur', name: 'Thrissur', stateSlug: 'kerala', lat: 10.5276, lng: 76.2144, goldSpreadPer10gInr: 540, silverSpreadPerKgInr: 3450, platinumSpreadPer10gInr: 255 },
  // Gujarat
  { slug: 'ahmedabad', name: 'Ahmedabad', stateSlug: 'gujarat', lat: 23.0225, lng: 72.5714, goldSpreadPer10gInr: 140, silverSpreadPerKgInr: 900, platinumSpreadPer10gInr: 100, isMetro: true },
  { slug: 'surat', name: 'Surat', stateSlug: 'gujarat', lat: 21.1702, lng: 72.8311, goldSpreadPer10gInr: 130, silverSpreadPerKgInr: 850, platinumSpreadPer10gInr: 95 },
  { slug: 'vadodara', name: 'Vadodara', stateSlug: 'gujarat', lat: 22.3072, lng: 73.1812, goldSpreadPer10gInr: 160, silverSpreadPerKgInr: 950, platinumSpreadPer10gInr: 110 },
  { slug: 'rajkot', name: 'Rajkot', stateSlug: 'gujarat', lat: 22.3039, lng: 70.8022, goldSpreadPer10gInr: 150, silverSpreadPerKgInr: 920, platinumSpreadPer10gInr: 105 },
  // West Bengal
  { slug: 'kolkata', name: 'Kolkata', stateSlug: 'west-bengal', lat: 22.5726, lng: 88.3639, goldSpreadPer10gInr: 190, silverSpreadPerKgInr: 1200, platinumSpreadPer10gInr: 130, isMetro: true },
  { slug: 'siliguri', name: 'Siliguri', stateSlug: 'west-bengal', lat: 26.7271, lng: 88.3953, goldSpreadPer10gInr: 260, silverSpreadPerKgInr: 1500, platinumSpreadPer10gInr: 160 },
  { slug: 'durgapur', name: 'Durgapur', stateSlug: 'west-bengal', lat: 23.5204, lng: 87.3119, goldSpreadPer10gInr: 230, silverSpreadPerKgInr: 1350, platinumSpreadPer10gInr: 145 },
  // Uttar Pradesh
  { slug: 'lucknow', name: 'Lucknow', stateSlug: 'uttar-pradesh', lat: 26.8467, lng: 80.9462, goldSpreadPer10gInr: 280, silverSpreadPerKgInr: 1650, platinumSpreadPer10gInr: 170, isMetro: true },
  { slug: 'kanpur', name: 'Kanpur', stateSlug: 'uttar-pradesh', lat: 26.4499, lng: 80.3319, goldSpreadPer10gInr: 290, silverSpreadPerKgInr: 1700, platinumSpreadPer10gInr: 175 },
  { slug: 'varanasi', name: 'Varanasi', stateSlug: 'uttar-pradesh', lat: 25.3176, lng: 82.9739, goldSpreadPer10gInr: 310, silverSpreadPerKgInr: 1800, platinumSpreadPer10gInr: 185 },
  { slug: 'noida', name: 'Noida', stateSlug: 'uttar-pradesh', lat: 28.5355, lng: 77.391, goldSpreadPer10gInr: 220, silverSpreadPerKgInr: 1250, platinumSpreadPer10gInr: 140 },
  { slug: 'agra', name: 'Agra', stateSlug: 'uttar-pradesh', lat: 27.1767, lng: 78.0081, goldSpreadPer10gInr: 270, silverSpreadPerKgInr: 1550, platinumSpreadPer10gInr: 165 },
  { slug: 'prayagraj', name: 'Prayagraj', stateSlug: 'uttar-pradesh', lat: 25.4358, lng: 81.8463, goldSpreadPer10gInr: 300, silverSpreadPerKgInr: 1750, platinumSpreadPer10gInr: 180 },
  // Rajasthan
  { slug: 'jaipur', name: 'Jaipur', stateSlug: 'rajasthan', lat: 26.9124, lng: 75.7873, goldSpreadPer10gInr: 230, silverSpreadPerKgInr: 1350, platinumSpreadPer10gInr: 140, isMetro: true },
  { slug: 'jodhpur', name: 'Jodhpur', stateSlug: 'rajasthan', lat: 26.2389, lng: 73.0243, goldSpreadPer10gInr: 250, silverSpreadPerKgInr: 1450, platinumSpreadPer10gInr: 155 },
  { slug: 'udaipur', name: 'Udaipur', stateSlug: 'rajasthan', lat: 24.5854, lng: 73.7125, goldSpreadPer10gInr: 240, silverSpreadPerKgInr: 1400, platinumSpreadPer10gInr: 150 },
  { slug: 'kota', name: 'Kota', stateSlug: 'rajasthan', lat: 25.2138, lng: 75.8648, goldSpreadPer10gInr: 255, silverSpreadPerKgInr: 1480, platinumSpreadPer10gInr: 155 },
  // Madhya Pradesh
  { slug: 'indore', name: 'Indore', stateSlug: 'madhya-pradesh', lat: 22.7196, lng: 75.8577, goldSpreadPer10gInr: 230, silverSpreadPerKgInr: 1350, platinumSpreadPer10gInr: 145 },
  { slug: 'bhopal', name: 'Bhopal', stateSlug: 'madhya-pradesh', lat: 23.2599, lng: 77.4126, goldSpreadPer10gInr: 250, silverSpreadPerKgInr: 1450, platinumSpreadPer10gInr: 155 },
  { slug: 'jabalpur', name: 'Jabalpur', stateSlug: 'madhya-pradesh', lat: 23.1815, lng: 79.9864, goldSpreadPer10gInr: 270, silverSpreadPerKgInr: 1550, platinumSpreadPer10gInr: 165 },
  { slug: 'gwalior', name: 'Gwalior', stateSlug: 'madhya-pradesh', lat: 26.2183, lng: 78.1828, goldSpreadPer10gInr: 260, silverSpreadPerKgInr: 1500, platinumSpreadPer10gInr: 160 },
  // Punjab & Chandigarh
  { slug: 'ludhiana', name: 'Ludhiana', stateSlug: 'punjab', lat: 30.901, lng: 75.8573, goldSpreadPer10gInr: 280, silverSpreadPerKgInr: 1650, platinumSpreadPer10gInr: 165 },
  { slug: 'amritsar', name: 'Amritsar', stateSlug: 'punjab', lat: 31.634, lng: 74.8723, goldSpreadPer10gInr: 295, silverSpreadPerKgInr: 1750, platinumSpreadPer10gInr: 175 },
  { slug: 'jalandhar', name: 'Jalandhar', stateSlug: 'punjab', lat: 31.326, lng: 75.5762, goldSpreadPer10gInr: 290, silverSpreadPerKgInr: 1700, platinumSpreadPer10gInr: 170 },
  { slug: 'patiala', name: 'Patiala', stateSlug: 'punjab', lat: 30.3398, lng: 76.3869, goldSpreadPer10gInr: 285, silverSpreadPerKgInr: 1680, platinumSpreadPer10gInr: 168 },
  { slug: 'chandigarh', name: 'Chandigarh', stateSlug: 'chandigarh', lat: 30.7333, lng: 76.7794, goldSpreadPer10gInr: 270, silverSpreadPerKgInr: 1600, platinumSpreadPer10gInr: 160 },
  // Bihar & Jharkhand
  { slug: 'patna', name: 'Patna', stateSlug: 'bihar', lat: 25.5941, lng: 85.1376, goldSpreadPer10gInr: 370, silverSpreadPerKgInr: 2050, platinumSpreadPer10gInr: 200 },
  { slug: 'gaya', name: 'Gaya', stateSlug: 'bihar', lat: 24.7914, lng: 85.0002, goldSpreadPer10gInr: 390, silverSpreadPerKgInr: 2150, platinumSpreadPer10gInr: 210 },
  { slug: 'muzaffarpur', name: 'Muzaffarpur', stateSlug: 'bihar', lat: 26.1197, lng: 85.391, goldSpreadPer10gInr: 395, silverSpreadPerKgInr: 2200, platinumSpreadPer10gInr: 215 },
  { slug: 'ranchi', name: 'Ranchi', stateSlug: 'jharkhand', lat: 23.3441, lng: 85.3096, goldSpreadPer10gInr: 385, silverSpreadPerKgInr: 2100, platinumSpreadPer10gInr: 210 },
  { slug: 'jamshedpur', name: 'Jamshedpur', stateSlug: 'jharkhand', lat: 22.8046, lng: 86.2029, goldSpreadPer10gInr: 375, silverSpreadPerKgInr: 2050, platinumSpreadPer10gInr: 205 },
  { slug: 'dhanbad', name: 'Dhanbad', stateSlug: 'jharkhand', lat: 23.7957, lng: 86.4304, goldSpreadPer10gInr: 395, silverSpreadPerKgInr: 2150, platinumSpreadPer10gInr: 215 },
  // Odisha & Chhattisgarh
  { slug: 'bhubaneswar', name: 'Bhubaneswar', stateSlug: 'odisha', lat: 20.2961, lng: 85.8245, goldSpreadPer10gInr: 340, silverSpreadPerKgInr: 2200, platinumSpreadPer10gInr: 200 },
  { slug: 'cuttack', name: 'Cuttack', stateSlug: 'odisha', lat: 20.4625, lng: 85.883, goldSpreadPer10gInr: 345, silverSpreadPerKgInr: 2220, platinumSpreadPer10gInr: 205 },
  { slug: 'rourkela', name: 'Rourkela', stateSlug: 'odisha', lat: 22.2604, lng: 84.8536, goldSpreadPer10gInr: 365, silverSpreadPerKgInr: 2300, platinumSpreadPer10gInr: 215 },
  { slug: 'raipur', name: 'Raipur', stateSlug: 'chhattisgarh', lat: 21.2514, lng: 81.6296, goldSpreadPer10gInr: 350, silverSpreadPerKgInr: 1900, platinumSpreadPer10gInr: 190 },
  { slug: 'bilaspur', name: 'Bilaspur', stateSlug: 'chhattisgarh', lat: 22.0797, lng: 82.1409, goldSpreadPer10gInr: 365, silverSpreadPerKgInr: 1980, platinumSpreadPer10gInr: 200 },
  // Goa
  { slug: 'panaji', name: 'Panaji', stateSlug: 'goa', lat: 15.4909, lng: 73.8278, goldSpreadPer10gInr: 260, silverSpreadPerKgInr: 1500, platinumSpreadPer10gInr: 140 },
  { slug: 'margao', name: 'Margao', stateSlug: 'goa', lat: 15.2832, lng: 73.9862, goldSpreadPer10gInr: 265, silverSpreadPerKgInr: 1520, platinumSpreadPer10gInr: 145 },
  // Himachal, Uttarakhand, J&K, Ladakh
  { slug: 'shimla', name: 'Shimla', stateSlug: 'himachal-pradesh', lat: 31.1048, lng: 77.1734, goldSpreadPer10gInr: 410, silverSpreadPerKgInr: 2400, platinumSpreadPer10gInr: 240 },
  { slug: 'dharamshala', name: 'Dharamshala', stateSlug: 'himachal-pradesh', lat: 32.219, lng: 76.3234, goldSpreadPer10gInr: 425, silverSpreadPerKgInr: 2480, platinumSpreadPer10gInr: 245 },
  { slug: 'dehradun', name: 'Dehradun', stateSlug: 'uttarakhand', lat: 30.3165, lng: 78.0322, goldSpreadPer10gInr: 355, silverSpreadPerKgInr: 2080, platinumSpreadPer10gInr: 205 },
  { slug: 'haridwar', name: 'Haridwar', stateSlug: 'uttarakhand', lat: 29.9457, lng: 78.1642, goldSpreadPer10gInr: 350, silverSpreadPerKgInr: 2050, platinumSpreadPer10gInr: 200 },
  { slug: 'haldwani', name: 'Haldwani', stateSlug: 'uttarakhand', lat: 29.2183, lng: 79.513, goldSpreadPer10gInr: 370, silverSpreadPerKgInr: 2150, platinumSpreadPer10gInr: 215 },
  { slug: 'srinagar', name: 'Srinagar', stateSlug: 'jammu-and-kashmir', lat: 34.0837, lng: 74.7973, goldSpreadPer10gInr: 495, silverSpreadPerKgInr: 2850, platinumSpreadPer10gInr: 285 },
  { slug: 'jammu', name: 'Jammu', stateSlug: 'jammu-and-kashmir', lat: 32.7266, lng: 74.857, goldSpreadPer10gInr: 470, silverSpreadPerKgInr: 2700, platinumSpreadPer10gInr: 265 },
  { slug: 'leh', name: 'Leh', stateSlug: 'ladakh', lat: 34.1526, lng: 77.5771, goldSpreadPer10gInr: 720, silverSpreadPerKgInr: 4200, platinumSpreadPer10gInr: 390 },
  // North East & Sikkim
  { slug: 'guwahati', name: 'Guwahati', stateSlug: 'assam', lat: 26.1445, lng: 91.7362, goldSpreadPer10gInr: 510, silverSpreadPerKgInr: 3050, platinumSpreadPer10gInr: 275 },
  { slug: 'silchar', name: 'Silchar', stateSlug: 'assam', lat: 24.8333, lng: 92.7789, goldSpreadPer10gInr: 540, silverSpreadPerKgInr: 3200, platinumSpreadPer10gInr: 295 },
  { slug: 'dibrugarh', name: 'Dibrugarh', stateSlug: 'assam', lat: 27.4728, lng: 94.912, goldSpreadPer10gInr: 550, silverSpreadPerKgInr: 3250, platinumSpreadPer10gInr: 300 },
  { slug: 'itanagar', name: 'Itanagar', stateSlug: 'arunachal-pradesh', lat: 27.0844, lng: 93.6053, goldSpreadPer10gInr: 680, silverSpreadPerKgInr: 3900, platinumSpreadPer10gInr: 360 },
  { slug: 'imphal', name: 'Imphal', stateSlug: 'manipur', lat: 24.817, lng: 93.9368, goldSpreadPer10gInr: 650, silverSpreadPerKgInr: 3800, platinumSpreadPer10gInr: 350 },
  { slug: 'shillong', name: 'Shillong', stateSlug: 'meghalaya', lat: 25.5788, lng: 91.8933, goldSpreadPer10gInr: 610, silverSpreadPerKgInr: 3600, platinumSpreadPer10gInr: 330 },
  { slug: 'aizawl', name: 'Aizawl', stateSlug: 'mizoram', lat: 23.7271, lng: 92.7176, goldSpreadPer10gInr: 670, silverSpreadPerKgInr: 3900, platinumSpreadPer10gInr: 360 },
  { slug: 'kohima', name: 'Kohima', stateSlug: 'nagaland', lat: 25.6751, lng: 94.1086, goldSpreadPer10gInr: 660, silverSpreadPerKgInr: 3850, platinumSpreadPer10gInr: 350 },
  { slug: 'dimapur', name: 'Dimapur', stateSlug: 'nagaland', lat: 25.9091, lng: 93.7266, goldSpreadPer10gInr: 640, silverSpreadPerKgInr: 3750, platinumSpreadPer10gInr: 340 },
  { slug: 'agartala', name: 'Agartala', stateSlug: 'tripura', lat: 23.8315, lng: 91.2868, goldSpreadPer10gInr: 620, silverSpreadPerKgInr: 3700, platinumSpreadPer10gInr: 340 },
  { slug: 'gangtok', name: 'Gangtok', stateSlug: 'sikkim', lat: 27.3314, lng: 88.6138, goldSpreadPer10gInr: 590, silverSpreadPerKgInr: 3400, platinumSpreadPer10gInr: 320 },
  // Remaining Union Territories
  { slug: 'puducherry', name: 'Puducherry', stateSlug: 'puducherry', lat: 11.9416, lng: 79.8083, goldSpreadPer10gInr: 560, silverSpreadPerKgInr: 3750, platinumSpreadPer10gInr: 280 },
  { slug: 'karaikal', name: 'Karaikal', stateSlug: 'puducherry', lat: 10.9254, lng: 79.838, goldSpreadPer10gInr: 575, silverSpreadPerKgInr: 3800, platinumSpreadPer10gInr: 285 },
  { slug: 'port-blair', name: 'Sri Vijaya Puram (Port Blair)', stateSlug: 'andaman-and-nicobar-islands', lat: 11.6234, lng: 92.7265, goldSpreadPer10gInr: 740, silverSpreadPerKgInr: 4400, platinumSpreadPer10gInr: 400 },
  { slug: 'daman', name: 'Daman', stateSlug: 'dadra-and-nagar-haveli-and-daman-and-diu', lat: 20.3974, lng: 72.8328, goldSpreadPer10gInr: 220, silverSpreadPerKgInr: 1300, platinumSpreadPer10gInr: 140 },
  { slug: 'silvassa', name: 'Silvassa', stateSlug: 'dadra-and-nagar-haveli-and-daman-and-diu', lat: 20.2763, lng: 73.0083, goldSpreadPer10gInr: 225, silverSpreadPerKgInr: 1320, platinumSpreadPer10gInr: 145 },
  { slug: 'kavaratti', name: 'Kavaratti', stateSlug: 'lakshadweep', lat: 10.5593, lng: 72.6358, goldSpreadPer10gInr: 760, silverSpreadPerKgInr: 4500, platinumSpreadPer10gInr: 410 },
];

export function getAllStates(): StateInfo[] {
  return INDIAN_STATES;
}

export function getStateBySlug(stateSlug: string): StateInfo | undefined {
  return INDIAN_STATES.find((s) => s.slug === stateSlug);
}

export function getCitiesByState(stateSlug: string): CityInfo[] {
  return INDIAN_CITIES.filter((c) => c.stateSlug === stateSlug);
}

export function getCityBySlug(stateSlug: string, citySlug: string): CityInfo | undefined {
  return INDIAN_CITIES.find((c) => c.stateSlug === stateSlug && c.slug === citySlug);
}

export function findCityBySlug(citySlug: string): CityInfo | undefined {
  return INDIAN_CITIES.find((c) => c.slug === citySlug);
}

export function getMetroCities(): CityInfo[] {
  return INDIAN_CITIES.filter((c) => c.isMetro);
}

export function searchLocations(query: string): {
  states: StateInfo[];
  cities: Array<CityInfo & { stateName: string }>;
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      states: INDIAN_STATES.slice(0, 12),
      cities: getMetroCities().map((c) => ({
        ...c,
        stateName: getStateBySlug(c.stateSlug)?.name ?? '',
      })),
    };
  }

  const states = INDIAN_STATES.filter(
    (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase() === q
  );

  const cities = INDIAN_CITIES.filter((c) => {
    const stateName = getStateBySlug(c.stateSlug)?.name.toLowerCase() ?? '';
    return c.name.toLowerCase().includes(q) || stateName.includes(q);
  }).map((c) => ({
    ...c,
    stateName: getStateBySlug(c.stateSlug)?.name ?? '',
  }));

  return { states, cities };
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function findNearestCity(lat: number, lng: number): CityInfo {
  let best = INDIAN_CITIES[0];
  let minDistance = Number.POSITIVE_INFINITY;

  for (const city of INDIAN_CITIES) {
    const dLat = toRad(city.lat - lat);
    const dLng = toRad(city.lng - lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat)) * Math.cos(toRad(city.lat)) * Math.sin(dLng / 2) ** 2;
    const distance = 2 * 6371 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (distance < minDistance) {
      minDistance = distance;
      best = city;
    }
  }
  return best;
}
