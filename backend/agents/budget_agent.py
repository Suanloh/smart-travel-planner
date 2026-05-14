def budget_agent(days, budget):

    per_day = budget / days

    return {
        "hotel": round(per_day * 0.4, 2),
        "food": round(per_day * 0.3, 2),
        "transport": round(per_day * 0.2, 2),
        "activities": round(per_day * 0.1, 2),
    }