import React from 'react';
import PropTypes from 'prop-types';
import { Form } from '@openedx/paragon';

const SkillsSection = ({ skills, onChange }) => (
  <Form.Group>
    <Form.Label>Skills</Form.Label>
    <Form.Control
      value={skills.join(',')}
      onChange={(e) => onChange(e.target.value.split(','), 'skills')}
      onBlur={() => onChange(skills.map((s) => s.trim()).filter(Boolean), 'skills')}
    />
    <Form.Text>Separate skills with commas</Form.Text>
  </Form.Group>
);

SkillsSection.defaultProps = { skills: [] };
SkillsSection.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.string),
  onChange: PropTypes.func.isRequired,
};

export default SkillsSection;