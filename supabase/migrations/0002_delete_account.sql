-- Permite que o usuário exclua a própria conta e todos os dados associados
-- (professional_profiles e anamneses são removidos via "on delete cascade" em auth.users)

create or replace function public.delete_my_account()
returns void as $$
begin
  delete from auth.users where id = auth.uid();
end;
$$ language plpgsql security definer set search_path = public;

grant execute on function public.delete_my_account() to authenticated;
