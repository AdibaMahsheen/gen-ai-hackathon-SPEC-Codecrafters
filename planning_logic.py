
"""
BuildWise AI - Construction Planning Logic v1.0
This module provides the core estimation algorithms used by the BuildWise AI platform.
Calculations are based on standard industry benchmarks for residential, commercial, and industrial projects.
"""

import math

class ConstructionPlanner:
    def __init__(self, project_type, area_sqft, budget, deadline_months):
        self.project_type = project_type
        self.area_sqft = area_sqft
        self.budget = budget
        self.deadline_months = deadline_months
        
        # Industry standard cost per square foot
        self.rates = {
            'Residential': 155.0,
            'Commercial': 225.0,
            'Industrial': 185.0,
            'Infrastructure': 375.0
        }

    def estimate_costs(self):
        """Calculates total cost and provides a categorical breakdown."""
        base_rate = self.rates.get(self.project_type, 200.0)
        total_cost = self.area_sqft * base_rate
        
        # Standard percentage-based breakdown
        breakdown = {
            "Labor": total_cost * 0.35,
            "Materials": total_cost * 0.45,
            "Equipment": total_cost * 0.10,
            "Permits & Legal": total_cost * 0.05,
            "Contingency": total_cost * 0.05
        }
        
        return total_cost, breakdown

    def calculate_materials(self):
        """Predicts major material quantities based on floor area."""
        return {
            "Concrete": (self.area_sqft * 0.45, "cubic yards"),
            "Steel Rebar": (self.area_sqft * 3.8, "lbs"),
            "Bricks/Blocks": (self.area_sqft * 12.5, "units"),
            "Structural Lumber": (self.area_sqft * 5.2, "board feet") if self.project_type == 'Residential' else (0, "N/A")
        }

    def perform_risk_assessment(self, est_cost):
        """Identifies potential project risks based on user inputs."""
        risks = []
        
        # Budget Risk
        if est_cost > self.budget:
            variance = ((est_cost - self.budget) / self.budget) * 100
            risks.append({
                "type": "Budget",
                "severity": "High" if variance > 20 else "Medium",
                "msg": f"Estimated cost is {variance:.1f}% over target budget."
            })
            
        # Deadline Risk
        min_months = math.ceil(self.area_sqft / 500) # Simple heuristic: 500sqft per month
        if self.deadline_months < min_months:
            risks.append({
                "type": "Timeline",
                "severity": "High",
                "msg": f"Deadline of {self.deadline_months}m is aggressive. Est. minimum: {min_months}m."
            })
            
        return risks

def main():
    # Example usage for a 2500 sqft residential project
    planner = ConstructionPlanner('Residential', 2500, 300000, 10)
    
    total, breakdown = planner.estimate_costs()
    materials = planner.calculate_materials()
    risks = planner.perform_risk_assessment(total)
    
    print("--- BuildWise AI Analysis ---")
    print(f"Project Type: Residential")
    print(f"Estimated Total Cost: ${total:,.2f}")
    print("\nMaterial Requirements:")
    for mat, (qty, unit) in materials.items():
        if qty > 0: print(f"- {mat}: {qty:,.0f} {unit}")
        
    if risks:
        print("\nRisk Alerts:")
        for r in risks:
            print(f"[{r['severity']}] {r['type']}: {r['msg']}")

if __name__ == "__main__":
    main()
