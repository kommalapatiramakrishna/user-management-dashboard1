import { createClient } from 'npm:@supabase/supabase-js@2';
import express from 'npm:express@4.18.2';

const app = express();
app.use(express.json());

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

app.use((req, res, next) => {
  Object.entries(corsHeaders).forEach(([key, value]) => {
    res.setHeader(key, value);
  });
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseKey);

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateUserData(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!data.name || data.name.trim() === '') {
    errors.push('Name is required');
  }
  
  if (!data.email || data.email.trim() === '') {
    errors.push('Email is required');
  } else if (!validateEmail(data.email)) {
    errors.push('Invalid email format');
  }
  
  if (!data.phone || data.phone.trim() === '') {
    errors.push('Phone is required');
  }
  
  if (!data.company || data.company.trim() === '') {
    errors.push('Company is required');
  }
  
  if (!data.street || data.street.trim() === '') {
    errors.push('Street address is required');
  }
  
  if (!data.city || data.city.trim() === '') {
    errors.push('City is required');
  }
  
  if (!data.zipcode || data.zipcode.trim() === '') {
    errors.push('Zipcode is required');
  }
  
  return { valid: errors.length === 0, errors };
}

app.get('/users-api/users', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch users' });
  }
});

app.get('/users-api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    
    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch user' });
  }
});

app.post('/users-api/users', async (req, res) => {
  try {
    const userData = req.body;
    
    const validation = validateUserData(userData);
    if (!validation.valid) {
      return res.status(400).json({ success: false, errors: validation.errors });
    }
    
    const { data, error } = await supabase
      .from('users')
      .insert([{
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        phone: userData.phone.trim(),
        company: userData.company.trim(),
        street: userData.street.trim(),
        city: userData.city.trim(),
        zipcode: userData.zipcode.trim(),
        lat: userData.lat ? parseFloat(userData.lat) : null,
        lng: userData.lng ? parseFloat(userData.lng) : null,
      }])
      .select()
      .single();
    
    if (error) {
      if (error.code === '23505') {
        return res.status(400).json({ success: false, error: 'Email already exists' });
      }
      throw error;
    }
    
    res.status(201).json({ success: true, data });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ success: false, error: 'Failed to create user' });
  }
});

app.put('/users-api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const userData = req.body;
    
    const validation = validateUserData(userData);
    if (!validation.valid) {
      return res.status(400).json({ success: false, errors: validation.errors });
    }
    
    const { data, error } = await supabase
      .from('users')
      .update({
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        phone: userData.phone.trim(),
        company: userData.company.trim(),
        street: userData.street.trim(),
        city: userData.city.trim(),
        zipcode: userData.zipcode.trim(),
        lat: userData.lat ? parseFloat(userData.lat) : null,
        lng: userData.lng ? parseFloat(userData.lng) : null,
      })
      .eq('id', id)
      .select()
      .maybeSingle();
    
    if (error) {
      if (error.code === '23505') {
        return res.status(400).json({ success: false, error: 'Email already exists' });
      }
      throw error;
    }
    
    if (!data) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ success: false, error: 'Failed to update user' });
  }
});

app.delete('/users-api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('users')
      .delete()
      .eq('id', id)
      .select()
      .maybeSingle();
    
    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ success: false, error: 'Failed to delete user' });
  }
});

app.all('*', (req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

app.listen(8000);