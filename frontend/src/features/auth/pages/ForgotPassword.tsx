import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Link as MuiLink } from '@mui/material';
import { useNavigate } from 'react-router';
import { Route } from '../../../shared/types/enum';
import { forgotPasswordSchema } from '../schema/AuthSchema';
import type { ForgotPasswordFormValues } from '../schema/AuthSchema';

const ForgotPassword = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<ForgotPasswordFormValues>({ email: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ForgotPasswordFormValues, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ForgotPasswordFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = forgotPasswordSchema.safeParse(formData);
    
    if (!validation.success) {
      const errorMap: Partial<Record<keyof ForgotPasswordFormValues, string>> = {};
      validation.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ForgotPasswordFormValues;
        if (!errorMap[field]) errorMap[field] = issue.message;
      });
      setErrors(errorMap);
      return;
    }
    
    setErrors({});
    console.log('Forgot password form submitted:', validation.data);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Card sx={{ maxWidth: 400, width: '100%', m: 2, boxShadow: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" align="center" fontWeight="bold" sx={{ mb: 2 }}>
            Forgot Password
          </Typography>
          
          <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
            Enter your email address to receive a password reset link.
          </Typography>
          
          <form onSubmit={handleSubmit} noValidate>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField 
                name="email"
                label="Email Address" 
                variant="outlined" 
                fullWidth 
                type="email" 
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
              />

              <Button type="submit" variant="contained" color="primary" size="large" fullWidth>
                Send Reset Link
              </Button>

              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                <MuiLink 
                  component="button"
                  variant="body2" 
                  onClick={(e) => { e.preventDefault(); navigate(Route.LOGIN); }}
                  sx={{ textDecoration: 'none' }}
                >
                  Back to Login
                </MuiLink>
              </Box>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ForgotPassword;
