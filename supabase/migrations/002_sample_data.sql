/*
  # Sample Data for AgentOpsOS CRM

  Realistic test data to demonstrate the system capabilities.
  Includes users, leads, quotes, messages, and tasks with proper relationships.
*/

-- Sample users
INSERT INTO users (id, email, full_name, role, phone, timezone) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'admin@agentopsos.com', 'Alex Chen', 'admin', '+1-555-0101', 'America/New_York'),
  ('550e8400-e29b-41d4-a716-446655440002', 'sarah@agentopsos.com', 'Sarah Johnson', 'manager', '+1-555-0102', 'America/Los_Angeles'),
  ('550e8400-e29b-41d4-a716-446655440003', 'mike@agentopsos.com', 'Mike Rodriguez', 'agent', '+1-555-0103', 'America/Chicago'),
  ('550e8400-e29b-41d4-a716-446655440004', 'emma@agentopsos.com', 'Emma Wilson', 'agent', '+1-555-0104', 'America/New_York');

-- Sample leads with various statuses and sources
INSERT INTO leads (id, first_name, last_name, email, phone, company, title, source, status, priority, score, estimated_value, tags, notes, assigned_to, next_follow_up_at) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'John', 'Smith', 'john@techcorp.com', '+1-555-1001', 'TechCorp Inc', 'CTO', 'website', 'qualified', 'high', 85, 50000.00, '{"enterprise", "tech", "hot"}', 'Very interested in our enterprise solution. Mentioned budget of $50k+', '550e8400-e29b-41d4-a716-446655440003', now() + interval '2 days'),
  ('660e8400-e29b-41d4-a716-446655440002', 'Lisa', 'Davis', 'lisa@startup.io', '+1-555-1002', 'StartupIO', 'Founder', 'referral', 'new', 'medium', 60, 15000.00, '{"startup", "saas"}', 'Referred by existing client. Looking for growth tools.', '550e8400-e29b-41d4-a716-446655440004', now() + interval '1 day'),
  ('660e8400-e29b-41d4-a716-446655440003', 'Robert', 'Brown', 'robert@consulting.com', '+1-555-1003', 'Brown Consulting', 'Partner', 'cold_outreach', 'contacted', 'low', 30, 8000.00, '{"consulting", "small_business"}', 'Initial contact made. Needs more information about pricing.', '550e8400-e29b-41d4-a716-446655440003', now() + interval '3 days'),
  ('660e8400-e29b-41d4-a716-446655440004', 'Maria', 'Garcia', 'maria@ecommerce.shop', '+1-555-1004', 'E-Commerce Shop', 'Marketing Director', 'ads', 'proposal', 'urgent', 90, 75000.00, '{"ecommerce", "marketing", "enterprise"}', 'Ready to move forward. Waiting for final proposal.', '550e8400-e29b-41d4-a716-446655440002', now() + interval '1 day');

-- Sample quotes
INSERT INTO quotes (id, lead_id, quote_number, title, description, status, subtotal, tax_rate, tax_amount, total_amount, valid_until, terms, line_items, created_by) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'Q-2024-001', 'Enterprise CRM Solution', 'Complete CRM implementation with custom integrations', 'sent', 45000.00, 0.0875, 3937.50, 48937.50, current_date + interval '30 days', 'Net 30 payment terms. Implementation begins upon contract signing.', '[{"name": "CRM License (Annual)", "quantity": 1, "rate": 25000.00, "amount": 25000.00}, {"name": "Custom Integration", "quantity": 1, "rate": 15000.00, "amount": 15000.00}, {"name": "Training & Support", "quantity": 1, "rate": 5000.00, "amount": 5000.00}]', '550e8400-e29b-41d4-a716-446655440003'),
  ('770e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440004', 'Q-2024-002', 'E-Commerce Marketing Automation', 'Advanced marketing automation suite for e-commerce', 'draft', 68000.00, 0.0875, 5950.00, 73950.00, current_date + interval '45 days', 'Net 15 payment terms. Includes 6 months premium support.', '[{"name": "Marketing Automation Platform", "quantity": 1, "rate": 40000.00, "amount": 40000.00}, {"name": "E-commerce Integrations", "quantity": 1, "rate": 18000.00, "amount": 18000.00}, {"name": "Premium Support (6 months)", "quantity": 1, "rate": 10000.00, "amount": 10000.00}]', '550e8400-e29b-41d4-a716-446655440002');

-- Sample messages
INSERT INTO messages (id, type, category, subject, content, lead_id, sent_by, sent_to, status, sent_at) VALUES
  ('880e8400-e29b-41d4-a716-446655440001', 'email', 'manual', 'Follow up on CRM Discussion', 'Hi John,\n\nThanks for the great conversation yesterday about your CRM needs. As discussed, I''ve prepared a comprehensive proposal that addresses your specific requirements.\n\nKey highlights:\n- Enterprise-grade security\n- Custom API integrations\n- Dedicated support team\n\nI''ll send over the detailed proposal by end of day. Let me know if you have any questions!\n\nBest regards,\nMike', '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', 'john@techcorp.com', 'delivered', now() - interval '2 hours'),
  ('880e8400-e29b-41d4-a716-446655440002', 'sms', 'automated', 'Welcome to AgentOpsOS', 'Hi Lisa! Thanks for your interest in AgentOpsOS. Your dedicated agent Emma will reach out within 24 hours to discuss your needs. Reply STOP to opt out.', '660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440004', '+1-555-1002', 'delivered', now() - interval '1 day'),
  ('880e8400-e29b-41d4-a716-446655440003', 'email', 'template', 'Proposal Ready for Review', 'Hi Maria,\n\nYour custom proposal is ready! We''ve included everything we discussed:\n\n✓ Advanced marketing automation\n✓ E-commerce platform integrations\n✓ Real-time analytics dashboard\n✓ 24/7 premium support\n\nTotal investment: $73,950 (includes 6 months premium support)\n\nReady to transform your marketing? Let''s schedule a call to review the details.\n\nBest,\nSarah Johnson', '660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'maria@ecommerce.shop', 'opened', now() - interval '6 hours');

-- Sample tasks
INSERT INTO tasks (id, title, description, type, status, priority, assigned_to, created_by, lead_id, due_date) VALUES
  ('990e8400-e29b-41d4-a716-446655440001', 'Send proposal to TechCorp', 'Finalize and send the enterprise CRM proposal to John Smith', 'proposal', 'completed', 'high', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', now() - interval '1 day'),
  ('990e8400-e29b-41d4-a716-446655440002', 'Follow up call with StartupIO', 'Schedule discovery call to understand their specific needs and pain points', 'call', 'pending', 'medium', '550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440002', now() + interval '1 day'),
  ('990e8400-e29b-41d4-a716-446655440003', 'Prepare demo for E-Commerce Shop', 'Create custom demo showcasing marketing automation features relevant to e-commerce', 'meeting', 'in_progress', 'urgent', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440004', now() + interval '2 days'),
  ('990e8400-e29b-41d4-a716-446655440004', 'Research Brown Consulting competitors', 'Analyze their current tools and identify competitive advantages for our pitch', 'general', 'pending', 'low', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440003', now() + interval '5 days');
