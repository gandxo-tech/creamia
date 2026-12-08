export function useTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
