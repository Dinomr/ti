-- Juego de integración TI: esquema para Supabase (PostgreSQL)
-- Pegar completo en Supabase > SQL Editor > Run. Se puede volver a ejecutar sin problema.
-- Datos que guarda: solo el nombre o apodo que cada jugador escribe y sus respuestas. Se borran solos a los 2 días.
-- Seguridad: RLS activo; el navegador solo puede LEER columnas no sensibles. Todo cambio pasa por funciones
-- que validan un token secreto (del presentador o de cada jugador). Los tokens viven en tablas sin acceso público.

create table if not exists public.juego_partidas (
  id uuid primary key default gen_random_uuid(),
  codigo varchar(6) not null unique,
  estado varchar(12) not null default 'sala' check (estado in ('sala', 'abierta', 'revelada', 'fin')),
  pregunta varchar(40),
  opciones jsonb,
  correcta integer,
  segundos integer not null default 30 check (segundos between 5 and 120),
  abierta_en timestamptz,
  creada_en timestamptz not null default now()
);
comment on table public.juego_partidas is 'Partidas del juego de integración TI (una por sesión en vivo)';
comment on column public.juego_partidas.id is 'Identificador de la partida';
comment on column public.juego_partidas.codigo is 'Código de 4 dígitos que los jugadores escriben para unirse';
comment on column public.juego_partidas.estado is 'sala, abierta (recibe respuestas), revelada o fin';
comment on column public.juego_partidas.pregunta is 'Clave de la pregunta actual, por ejemplo emoji-3';
comment on column public.juego_partidas.opciones is 'Textos de las opciones de la pregunta actual (arreglo JSON)';
comment on column public.juego_partidas.correcta is 'Índice de la opción correcta; queda vacío hasta revelar';
comment on column public.juego_partidas.segundos is 'Tiempo límite por pregunta';
comment on column public.juego_partidas.abierta_en is 'Momento en que se abrió la pregunta actual';
comment on column public.juego_partidas.creada_en is 'Fecha de creación; se borra a los 2 días';

create table if not exists public.juego_partidas_secreto (
  partida_id uuid primary key references public.juego_partidas (id) on delete cascade,
  token_anfitrion uuid not null default gen_random_uuid()
);
comment on table public.juego_partidas_secreto is 'Token del presentador; sin acceso desde el navegador';
comment on column public.juego_partidas_secreto.partida_id is 'Partida a la que pertenece el token';
comment on column public.juego_partidas_secreto.token_anfitrion is 'Token secreto que autoriza controlar la partida';

create table if not exists public.juego_jugadores (
  id uuid primary key default gen_random_uuid(),
  partida_id uuid not null references public.juego_partidas (id) on delete cascade,
  apodo varchar(24) not null check (char_length(apodo) between 1 and 24),
  puntos integer not null default 0,
  creado_en timestamptz not null default now(),
  unique (partida_id, apodo)
);
create index if not exists juego_jugadores_partida_idx on public.juego_jugadores (partida_id, puntos desc);
comment on table public.juego_jugadores is 'Jugadores unidos a una partida';
comment on column public.juego_jugadores.id is 'Identificador del jugador';
comment on column public.juego_jugadores.partida_id is 'Partida a la que se unió';
comment on column public.juego_jugadores.apodo is 'Nombre o apodo que escribió el jugador';
comment on column public.juego_jugadores.puntos is 'Puntaje total, calculado por el servidor';
comment on column public.juego_jugadores.creado_en is 'Momento en que se unió';

create table if not exists public.juego_jugadores_secreto (
  jugador_id uuid primary key references public.juego_jugadores (id) on delete cascade,
  token uuid not null default gen_random_uuid()
);
comment on table public.juego_jugadores_secreto is 'Token de cada jugador; sin acceso desde el navegador';
comment on column public.juego_jugadores_secreto.jugador_id is 'Jugador dueño del token';
comment on column public.juego_jugadores_secreto.token is 'Token secreto que autoriza responder';

create table if not exists public.juego_respuestas (
  partida_id uuid not null references public.juego_partidas (id) on delete cascade,
  jugador_id uuid not null references public.juego_jugadores (id) on delete cascade,
  pregunta varchar(40) not null,
  opcion integer not null,
  ms integer not null,
  puntos integer not null default 0,
  primary key (jugador_id, pregunta)
);
create index if not exists juego_respuestas_partida_idx on public.juego_respuestas (partida_id, pregunta);
comment on table public.juego_respuestas is 'Una respuesta por jugador y pregunta';
comment on column public.juego_respuestas.partida_id is 'Partida';
comment on column public.juego_respuestas.jugador_id is 'Jugador que respondió';
comment on column public.juego_respuestas.pregunta is 'Clave de la pregunta';
comment on column public.juego_respuestas.opcion is 'Índice de la opción elegida';
comment on column public.juego_respuestas.ms is 'Milisegundos que tardó en responder (medidos en el servidor)';
comment on column public.juego_respuestas.puntos is 'Puntos ganados: 500 por acierto + hasta 500 por rapidez';

-- Acceso: solo lectura de columnas no sensibles; nada de escritura directa
alter table public.juego_partidas enable row level security;
alter table public.juego_partidas_secreto enable row level security;
alter table public.juego_jugadores enable row level security;
alter table public.juego_jugadores_secreto enable row level security;
alter table public.juego_respuestas enable row level security;

revoke all on public.juego_partidas, public.juego_partidas_secreto, public.juego_jugadores,
  public.juego_jugadores_secreto, public.juego_respuestas from anon, authenticated;
grant select (id, codigo, estado, pregunta, opciones, correcta, segundos, abierta_en, creada_en) on public.juego_partidas to anon, authenticated;
grant select (id, partida_id, apodo, puntos, creado_en) on public.juego_jugadores to anon, authenticated;
grant select (partida_id, jugador_id, pregunta, opcion, puntos) on public.juego_respuestas to anon, authenticated;

drop policy if exists juego_partidas_lectura on public.juego_partidas;
create policy juego_partidas_lectura on public.juego_partidas for select to anon, authenticated using (creada_en > now() - interval '2 days');
drop policy if exists juego_jugadores_lectura on public.juego_jugadores;
create policy juego_jugadores_lectura on public.juego_jugadores for select to anon, authenticated using (true);
drop policy if exists juego_respuestas_lectura on public.juego_respuestas;
create policy juego_respuestas_lectura on public.juego_respuestas for select to anon, authenticated using (true);

-- Crear partida (presentador). Borra partidas de más de 2 días.
create or replace function public.juego_crear(p_segundos integer default 30)
returns json language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_cod varchar(6); v_tok uuid; v_i integer := 0;
begin
  delete from juego_partidas where creada_en < now() - interval '2 days';
  loop
    v_cod := (1000 + floor(random() * 9000))::integer::text;
    begin
      insert into juego_partidas (codigo, segundos) values (v_cod, greatest(5, least(120, coalesce(p_segundos, 30)))) returning id into v_id;
      exit;
    exception when unique_violation then
      v_i := v_i + 1;
      if v_i > 30 then raise exception 'No se pudo generar un código. Intenta de nuevo.'; end if;
    end;
  end loop;
  insert into juego_partidas_secreto (partida_id) values (v_id) returning token_anfitrion into v_tok;
  return json_build_object('partida_id', v_id, 'codigo', v_cod, 'token', v_tok);
end $$;

-- Unirse a una partida (jugador)
create or replace function public.juego_unirse(p_codigo varchar, p_apodo varchar)
returns json language plpgsql security definer set search_path = public as $$
declare v_pid uuid; v_jid uuid; v_tok uuid; v_apodo varchar(24);
begin
  v_apodo := btrim(regexp_replace(coalesce(p_apodo, ''), '[[:cntrl:]<>]', '', 'g'));
  if char_length(v_apodo) < 1 or char_length(v_apodo) > 24 then
    raise exception 'Escribe un nombre de 1 a 24 caracteres.';
  end if;
  select id into v_pid from juego_partidas
   where codigo = btrim(p_codigo) and estado <> 'fin' and creada_en > now() - interval '1 day';
  if v_pid is null then raise exception 'El código no es válido o la partida ya terminó.'; end if;
  if exists (select 1 from juego_jugadores where partida_id = v_pid and lower(apodo) = lower(v_apodo)) then
    raise exception 'Ese nombre ya está en uso. Prueba con otro.';
  end if;
  if (select count(*) from juego_jugadores where partida_id = v_pid) >= 300 then
    raise exception 'La partida está llena.';
  end if;
  insert into juego_jugadores (partida_id, apodo) values (v_pid, v_apodo) returning id into v_jid;
  insert into juego_jugadores_secreto (jugador_id) values (v_jid) returning token into v_tok;
  return json_build_object('partida_id', v_pid, 'jugador_id', v_jid, 'token', v_tok, 'apodo', v_apodo);
end $$;

-- Controlar la partida (presentador): abrir pregunta, revelar, volver a sala o terminar
create or replace function public.juego_controlar(
  p_partida uuid, p_token uuid, p_accion varchar,
  p_pregunta varchar default null, p_opciones jsonb default null, p_correcta integer default null, p_segundos integer default null)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from juego_partidas_secreto where partida_id = p_partida and token_anfitrion = p_token) then
    raise exception 'No autorizado.';
  end if;
  if p_accion = 'abrir' then
    if p_pregunta is null or jsonb_typeof(p_opciones) is distinct from 'array'
       or jsonb_array_length(p_opciones) not between 2 and 6 then
      raise exception 'Pregunta no válida.';
    end if;
    delete from juego_respuestas where partida_id = p_partida and pregunta = p_pregunta;
    update juego_partidas
       set estado = 'abierta', pregunta = left(p_pregunta, 40), opciones = p_opciones, correcta = null,
           segundos = coalesce(greatest(5, least(120, p_segundos)), segundos), abierta_en = clock_timestamp()
     where id = p_partida;
  elsif p_accion = 'revelar' then
    update juego_partidas set estado = 'revelada', correcta = p_correcta
     where id = p_partida and pregunta = p_pregunta;
    update juego_respuestas r
       set puntos = case when r.opcion = p_correcta
                         then 500 + greatest(0, round(500 * (1 - r.ms::numeric / (p.segundos * 1000))))::integer
                         else 0 end
      from juego_partidas p
     where p.id = r.partida_id and r.partida_id = p_partida and r.pregunta = p_pregunta;
  elsif p_accion = 'sala' then
    update juego_partidas set estado = 'sala' where id = p_partida;
  elsif p_accion = 'fin' then
    update juego_partidas set estado = 'fin' where id = p_partida;
  else
    raise exception 'Acción no válida.';
  end if;
  update juego_jugadores j
     set puntos = coalesce((select sum(r.puntos) from juego_respuestas r where r.jugador_id = j.id), 0)
   where j.partida_id = p_partida;
  return json_build_object('ok', true);
end $$;

-- Responder (jugador). El tiempo se mide en el servidor.
create or replace function public.juego_responder(p_jugador uuid, p_token uuid, p_pregunta varchar, p_opcion integer)
returns json language plpgsql security definer set search_path = public as $$
declare v_pid uuid; v_estado varchar; v_preg varchar; v_opc jsonb; v_seg integer; v_abierta timestamptz; v_ms integer;
begin
  select j.partida_id into v_pid
    from juego_jugadores j join juego_jugadores_secreto s on s.jugador_id = j.id
   where j.id = p_jugador and s.token = p_token;
  if v_pid is null then raise exception 'No autorizado.'; end if;
  select estado, pregunta, opciones, segundos, abierta_en into v_estado, v_preg, v_opc, v_seg, v_abierta
    from juego_partidas where id = v_pid;
  if v_estado <> 'abierta' or v_preg is distinct from p_pregunta then
    return json_build_object('estado', 'cerrada');
  end if;
  v_ms := floor(extract(epoch from (clock_timestamp() - v_abierta)) * 1000);
  if v_ms > v_seg * 1000 + 1500 then return json_build_object('estado', 'tarde'); end if;
  if p_opcion is null or p_opcion < 0 or p_opcion >= jsonb_array_length(v_opc) then
    return json_build_object('estado', 'invalida');
  end if;
  insert into juego_respuestas (partida_id, jugador_id, pregunta, opcion, ms)
  values (v_pid, p_jugador, p_pregunta, p_opcion, least(v_ms, v_seg * 1000))
  on conflict (jugador_id, pregunta) do nothing;
  if found then return json_build_object('estado', 'ok'); end if;
  return json_build_object('estado', 'repetida');
end $$;

revoke all on function public.juego_crear(integer) from public;
revoke all on function public.juego_unirse(varchar, varchar) from public;
revoke all on function public.juego_controlar(uuid, uuid, varchar, varchar, jsonb, integer, integer) from public;
revoke all on function public.juego_responder(uuid, uuid, varchar, integer) from public;
grant execute on function public.juego_crear(integer) to anon, authenticated;
grant execute on function public.juego_unirse(varchar, varchar) to anon, authenticated;
grant execute on function public.juego_controlar(uuid, uuid, varchar, varchar, jsonb, integer, integer) to anon, authenticated;
grant execute on function public.juego_responder(uuid, uuid, varchar, integer) to anon, authenticated;

-- Para borrar todo después del evento:
-- drop table if exists public.juego_respuestas, public.juego_jugadores_secreto, public.juego_jugadores, public.juego_partidas_secreto, public.juego_partidas cascade;
