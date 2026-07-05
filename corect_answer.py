 # Dictionary to map the number to its index
def two_sums(nums: list[int], target: int) -> list[int]:    
    seen = {}
    
    for i, num in enumerate(nums):
        complement = target - num
        
        # If the complement is already in the dictionary, return the pair
        if complement in seen:
            return [seen[complement], i]
        
        # Otherwise, store the index of the current number
        seen[num] = i
        
    return []