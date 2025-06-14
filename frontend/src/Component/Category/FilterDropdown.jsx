import React from 'react';

const FilterDropdown = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filter-bar">
      <select name="height" value={filters.height} onChange={handleChange}>
        <option value="">키</option>
        <option value="150 이하">150 이하</option>
        <option value="150-155">150-155</option>
        <option value="155-160">155-160</option>
        <option value="160-165">160-165</option>
        <option value="165-170">165-170</option>
        <option value="170-175">170-175</option>
        <option value="175-180">175-180</option>
        <option value="180 이상">180 이상</option>
      </select>
      <select name="weight" value={filters.weight} onChange={handleChange}>
        <option value="">몸무게</option>
        <option value="40-50">40-50</option>
        <option value="50-60">50-60</option>
        <option value="60-70">60-70</option>
        <option value="70-80">70-80</option>
        <option value="80-90">80-90</option>
        <option value="90-100">90-100</option>
        <option value="100 이상">100 이상</option>
      </select>
      <select name="color" value={filters.color} onChange={handleChange}>
        <option value="">색상</option>
        <option value="red">빨강</option>
        <option value="blue">파랑</option>
        <option value="yellow">노랑</option>
      </select>
      <select name="sort" value={filters.sort} onChange={handleChange}>
        <option value="popular">인기순</option>
        <option value="lowPrice">가격 낮은순</option>
        <option value="highPrice">가격 높은순</option>
      </select>
    </div>
  );
};

export default FilterDropdown;
