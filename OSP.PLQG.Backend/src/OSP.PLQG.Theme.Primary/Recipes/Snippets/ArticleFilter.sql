SELECT * FROM ContentItemIndex
WHERE ContentType = 'Article'
  AND Latest = 1
ORDER BY [CreatedUtc] DESC
LIMIT @limit OFFSET @offset;