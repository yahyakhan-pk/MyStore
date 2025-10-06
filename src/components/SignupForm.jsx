import React from 'react';
import { Button, Checkbox, Form, Input } from 'antd';
import { Link } from 'react-router-dom';

export default function LoginForm({ registerUser }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-blue-100 px-4">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">Create Account</h2>

        <Form
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={registerUser}
          autoComplete="off"
        >
          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Username</span>}
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input className="rounded-xl py-2 px-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all" placeholder="Enter username" />
          </Form.Item>

          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Email</span>}
            name="email"
            rules={[{ required: true, type: 'email', message: 'Please input a valid email!' }]}
          >
            <Input className="rounded-xl py-2 px-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all" placeholder="example@email.com" />
          </Form.Item>

          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Password</span>}
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password className="rounded-xl py-2 px-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 transition-all" placeholder="Enter password" />
          </Form.Item>

          <div className="flex items-center justify-between mb-6">
            <Form.Item name="remember" valuePropName="checked" className="mb-0">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
          </div>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-medium transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Sign Up
            </Button>
          </Form.Item>

          <div className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-medium">Login</Link>
          </div>
        </Form>
      </div>
    </div>
  );
}
